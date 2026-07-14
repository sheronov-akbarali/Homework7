import { BadRequestException } from '@nestjs/common';
import { diskStorage, Options } from 'multer';
import { extname } from 'path';
import { randomUUID } from 'crypto';

type MulterOptions = Options;

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const AVATAR_UPLOAD_DIR = './uploads/avatars';

export const avatarUploadOptions: MulterOptions = {
  storage: diskStorage({
    destination: AVATAR_UPLOAD_DIR,
    filename: (req, file, callback) => {
      callback(null, `${randomUUID()}${extname(file.originalname)}`);
    },
  }),
  fileFilter: (req, file, callback) => {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      callback(new BadRequestException('Only JPEG, PNG or WEBP images are allowed'));
      return;
    }
    callback(null, true);
  },
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
};
