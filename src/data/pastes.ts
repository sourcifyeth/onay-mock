// The requests of the page `pastes.html`: one request for each line, in the form that the paste
// page of the app takes. A script built them on 11 December 2026 and checked each call with eth_call.
export interface Paste {
  id: string
  chain: string
  what: string
  note?: string
  text: string
}

export const PASTES: Paste[] = [
  {
    id: 'base-wrap',
    chain: 'Base',
    what: 'Wrap 0.01 ETH into WETH',
    text: '{"chainId":8453,"from":"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045","to":"0x4200000000000000000000000000000000000006","value":"0x2386f26fc10000","data":"0xd0e30db0"}',
  },
  {
    id: 'arbitrum-usdc',
    chain: 'Arbitrum One',
    what: 'Send 25 USDC',
    text: '{"chainId":42161,"from":"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045","to":"0xaf88d065e77c8cC2239327C5EDb3A432268e5831","data":"0xa9059cbb000000000000000000000000b8c2c29ee19d8307cb7255e1cd9cbde883a267d500000000000000000000000000000000000000000000000000000000017d7840"}',
  },
  {
    id: 'op-approve',
    chain: 'OP Mainnet',
    what: 'Unlimited approval of USDC for Permit2',
    text: '{"chainId":10,"from":"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045","to":"0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85","data":"0x095ea7b3000000000000000000000000000000000022d473030f116ddee9f6b43ac78ba3ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"}',
  },
  {
    id: 'polygon-aave',
    chain: 'Polygon',
    what: 'Deposit 50 POL into Aave V3',
    text: '{"chainId":137,"from":"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045","to":"0xBC302053db3aA514A3c86B9221082f162B91ad63","value":"0x2b5e3af16b1880000","data":"0x474cf53d000000000000000000000000794a61358d6845594f94dc1db02a252b5b4814ad000000000000000000000000d8da6bf26964af9d7eed9e03e53415d37aa960450000000000000000000000000000000000000000000000000000000000000000"}',
  },
  {
    id: 'bnb-swap',
    chain: 'BNB Smart Chain',
    what: 'Swap 0.05 BNB for USDT on PancakeSwap',
    note: 'The smallest amount that the swap accepts is from the price of 11 December 2026. If the price of BNB is lower now, the simulation reverts.',
    text: '{"chainId":56,"from":"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045","to":"0x10ED43C718714eb63d5aA57B78B54704E256024E","value":"0xb1a2bc2ec50000","data":"0x7ff36ab50000000000000000000000000000000000000000000000012d4b1d3fcd722f840000000000000000000000000000000000000000000000000000000000000080000000000000000000000000d8da6bf26964af9d7eed9e03e53415d37aa9604500000000000000000000000000000000000000000000000000000000f48657000000000000000000000000000000000000000000000000000000000000000002000000000000000000000000bb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c00000000000000000000000055d398326f99059ff775485246999027b3197955"}',
  },
  {
    id: 'avalanche-send',
    chain: 'Avalanche C-Chain',
    what: 'Send 0.1 AVAX',
    text: '{"chainId":43114,"from":"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045","to":"0xb8c2C29ee19D8307cb7255e1Cd9CbDE883A267d5","value":"0x16345785d8a0000","data":"0x"}',
  },
  {
    id: 'polygon-eoa-approve',
    chain: 'Polygon',
    what: 'Unlimited approval of USDT for an account that is not a contract',
    text: '{"chainId":137,"from":"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045","to":"0xc2132D05D31c914a87C6611C10748AEb04B58e8F","data":"0x095ea7b3000000000000000000000000b8c2c29ee19d8307cb7255e1cd9cbde883a267d5ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"}',
  },
  {
    id: 'gnosis-wrap',
    chain: 'Gnosis',
    what: 'Wrap 2 xDAI into WXDAI',
    text: '{"chainId":100,"from":"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045","to":"0xe91D153E0b41518A2Ce8Dd3D7944Fa863463a97d","value":"0x1bc16d674ec80000","data":"0xd0e30db0"}',
  },
  {
    id: 'scroll-wrap',
    chain: 'Scroll',
    what: 'Wrap 0.01 ETH into WETH (a chain with no Etherscan)',
    text: '{"chainId":534352,"from":"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045","to":"0x5300000000000000000000000000000000000004","value":"0x2386f26fc10000","data":"0xd0e30db0"}',
  },
  {
    id: 'base-permit',
    chain: 'Base',
    what: 'Permit: let the Aave V3 Pool spend 50 USDC (EIP-712 signature)',
    text: '{"method":"eth_signTypedData_v4","params":["0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045",{"types":{"EIP712Domain":[{"name":"name","type":"string"},{"name":"version","type":"string"},{"name":"chainId","type":"uint256"},{"name":"verifyingContract","type":"address"}],"Permit":[{"name":"owner","type":"address"},{"name":"spender","type":"address"},{"name":"value","type":"uint256"},{"name":"nonce","type":"uint256"},{"name":"deadline","type":"uint256"}]},"primaryType":"Permit","domain":{"name":"USD Coin","version":"2","chainId":8453,"verifyingContract":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"},"message":{"owner":"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045","spender":"0xA238Dd80C259a72e81d7e4664a9801593F98d1c5","value":"50000000","nonce":"0","deadline":"4102444800"}}]}',
  },
  {
    id: 'arbitrum-raw',
    chain: 'Arbitrum One',
    what: 'A real signed transaction that is already mined',
    text: '0x02f8af82a4b181f9808401c9c38083012de994af88d065e77c8cc2239327c5edb3a432268e583180b844a9059cbb000000000000000000000000436a74ffcacb636a92cf8406e686dd78e9952fc90000000000000000000000000000000000000000000000000000000000d143e1c001a052c7efa30508abd72053f4fd4c4c20ef64d5d27edeba268fc5fe084bf0baf629a0546ce0f50073ca1201bc9b97b07be3257a95f2288e03bc0805732d108de19284',
  },
]
