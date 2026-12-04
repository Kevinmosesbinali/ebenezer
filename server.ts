import crypto from 'crypto';
import dotenv from 'dotenv';
import express, { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import firebaseConfig from './firebase-applet-config.json' with { type: 'json' };

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

const uploadsDir = path.resolve(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

interface VerifiedUser {
  localId: string;
  email: string;
  emailVerified: boolean;
}

interface AuthenticatedRequest extends Request {
  verifiedUser?: VerifiedUser;
}

async function verifyFirebaseBearerToken(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  const idToken = authHeader.slice('Bearer '.length).trim();
  if (!idToken || idToken.length > 4096) {
    return res.status(401).json({ error: 'Invalid authentication token.' });
  }

  try {
    const response = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseConfig.apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );

    if (!response.ok) {
      return res.status(401).json({ error: 'Unauthorized: Token verification failed.' });
    }

    const payload = (await response.json()) as {
      users?: Array<{ localId?: string; email?: string; emailVerified?: boolean }>;
    };
    const account = payload.users?.[0];

    if (!account?.localId || !account.email || !account.emailVerified) {
      return res.status(403).json({ error: 'Verified Google account required.' });
    }

    req.verifiedUser = {
      localId: account.localId,
      email: account.email,
      emailVerified: account.emailVerified,
    };
    return next();
  } catch (error) {
    console.error('Token verification error:', error);
    return res.status(500).json({ error: 'Unable to verify authentication session.' });
  }
}

const ALLOWED_MIME_TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '6mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'ebenezer-investments' });
  });

  // Serve uploaded images safely with no-sniff headers
  app.use(
    '/uploads',
    express.static(uploadsDir, {
      maxAge: '7d',
      setHeaders: (res) => {
        res.setHeader('X-Content-Type-Options', 'nosniff');
      },
    })
  );

  // Authenticated image upload endpoint (Cloudinary when configured, safe local disk storage fallback)
  app.post('/api/upload', verifyFirebaseBearerToken, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { base64, mimeType, filename } = req.body as {
        base64?: string;
        mimeType?: string;
        filename?: string;
      };

      if (!base64 || typeof base64 !== 'string' || !mimeType || !ALLOWED_MIME_TYPES[mimeType]) {
        return res.status(400).json({ error: 'Invalid image payload. Allowed formats: JPEG, PNG, WebP.' });
      }

      const cleanBase64 = base64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
      const buffer = Buffer.from(cleanBase64, 'base64');

      if (buffer.length === 0 || buffer.length > 4 * 1024 * 1024) {
        return res.status(400).json({ error: 'Image must be between 1 byte and 4 MB.' });
      }

      const cloudName = process.env.VITE_CLOUDINARY_CLOUD_NAME;
      const uploadPreset = process.env.VITE_CLOUDINARY_UPLOAD_PRESET;

      if (cloudName && uploadPreset) {
        const formData = new FormData();
        formData.append('file', `data:${mimeType};base64,${cleanBase64}`);
        formData.append('upload_preset', uploadPreset);
        formData.append('folder', 'ebenezer-investments');

        const cloudRes = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`, {
          method: 'POST',
          body: formData,
        });

        if (cloudRes.ok) {
          const cloudData = (await cloudRes.json()) as { secure_url?: string };
          if (cloudData.secure_url) {
            return res.json({ url: cloudData.secure_url, provider: 'cloudinary' });
          }
        }
      }

      const ext = ALLOWED_MIME_TYPES[mimeType];
      const safeStem = (filename || 'image')
        .toLowerCase()
        .replace(/\.[^.]+$/, '')
        .replace(/[^a-z0-9_-]/g, '-')
        .slice(0, 32);
      const uniqueName = `${safeStem || 'media'}-${crypto.randomUUID().slice(0, 8)}${ext}`;
      const targetPath = path.resolve(uploadsDir, uniqueName);

      if (!targetPath.startsWith(uploadsDir + path.sep)) {
        return res.status(400).json({ error: 'Invalid target file path.' });
      }

      await fs.promises.writeFile(targetPath, buffer);
      return res.json({ url: `/uploads/${uniqueName}`, provider: 'local' });
    } catch (error) {
      console.error('Upload handler failed:', error);
      return res.status(500).json({ error: 'Failed to store uploaded image.' });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ebenezer Investments server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
