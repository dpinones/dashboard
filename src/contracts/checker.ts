import * as Client from 'checker';
import { rpcUrl } from './util';

export default new Client.Client({
  networkPassphrase: 'Test SDF Network ; September 2015',
  contractId: 'CBJYKZ5RUYHJVCDSJHQOX4G3P6B3ACR2FNIBXCYQKLEKWUETHRF4ZOXO',
  rpcUrl,
  publicKey: undefined,
});
