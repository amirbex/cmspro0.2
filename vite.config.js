import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({root:'web', plugins:[react()], server:{host: process.env.ATOZ_DEMO === '1' ? '0.0.0.0' : '127.0.0.1',port:5173,strictPort:true,allowedHosts:process.env.ATOZ_DEMO === '1' ? true : [],proxy:{'/api':{target:'http://127.0.0.1:4318'},'/brand-preview':{target:'http://127.0.0.1:4318'}}},build:{outDir:'../web-build',emptyOutDir:true}});
