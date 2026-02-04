import * as Client from 'abstract';
import { rpcUrl } from './util';

export default new Client.Client({
  networkPassphrase: 'Test SDF Network ; September 2015',
  contractId: 'CBYJIRDQAKEMCTKJXEADN37RXW5K67UBXFQ6VSW4HJNIYOZXYB7ONPXP',
  rpcUrl,
  publicKey: undefined,
});
