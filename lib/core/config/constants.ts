import { Platform } from 'react-native';

const HOST = Platform.OS === 'android' ? '10.0.2.2' : '127.0.0.1';

const BASE_URL = `http://${HOST}:8000/api`;
const MEDIA_URL = `http://${HOST}:8000`;

export { BASE_URL, MEDIA_URL };