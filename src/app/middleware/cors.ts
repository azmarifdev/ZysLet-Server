import { Request } from 'express';
import { CorsOptions } from 'cors';
import config from '../../config';

const defaultOrigins = [
   'http://localhost:3000',
   'http://localhost:3001',
   'http://localhost:4000',
   'http://localhost:5000',
   'https://admin.zyslet.com',
   'https://zyslet.com',
   'https://server.zyslet.com',
   'https://pickone-server.onrender.com',
];

const envOrigins = [config.client_url, config.admin_url, config.api_url].filter(
   Boolean
) as string[];

const origins = [...new Set([...defaultOrigins, ...envOrigins])];
export const corsOptionsDelegate = function (
   req: Request,
   callback: (err: Error | null, options?: CorsOptions) => void
) {
   const origin = req.header('Origin');
   let corsOptions: CorsOptions;

   // Allow requests without origin (like mobile apps, Postman, etc.)
   if (!origin) {
      corsOptions = {
         origin: true,
         credentials: true,
         methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
         allowedHeaders: ['Content-Type', 'Authorization'],
         exposedHeaders: ['Content-Disposition'],
      };
   } else if (
      origins.some(allowedOrigin => origin?.startsWith(allowedOrigin))
   ) {
      corsOptions = {
         origin: true,
         credentials: true,
         methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
         allowedHeaders: ['Content-Type', 'Authorization'],
         exposedHeaders: ['Content-Disposition'],
      };
   } else {
      corsOptions = { origin: false, credentials: false };
   }

   callback(null, corsOptions);
};
