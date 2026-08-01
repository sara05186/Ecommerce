import { Injectable } from '@nestjs/common';
import {compare,hash} from "bcrypt"
import CryptoJS from 'crypto-js';

@Injectable()
export class SecurityService {
  encryption({
    data,
    secretKey,
  }: {
    data: string;
    secretKey?: string;
  }) {
    secretKey = process.env.ENCRYPTION_KEY as string;

    const cipherText = CryptoJS.AES.encrypt(
      data,
      secretKey,
    ).toString();

    return cipherText;
  }

  decryption({
    cipherText,
    secretKey,
  }: {
    cipherText: string;
    secretKey?: string;
  }) {
    secretKey = process.env.ENC_KEY as string;

    const bytes = CryptoJS.AES.decrypt(
      cipherText,
      secretKey,
    );

    const originalText = bytes.toString(
      CryptoJS.enc.Utf8,
    );

    return originalText;
  }

  async createHash({
  data
}: {
  data: string;
}) {
  const cipherText = await hash(data, Number(process.env.SALT_ROUND) );
  return cipherText;
}

async compare({
  cipher,
  text,
}: {
  cipher: string;
  text: string;
}) {
  const result = await compare(text, cipher);
  return result;
}
}