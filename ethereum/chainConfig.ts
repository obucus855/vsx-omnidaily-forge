export interface ChainConfig {
  name:string;
  chainId:number;
  rpc:string;
}

export const chains: Record<string,ChainConfig> = {
  ethereum:{
    name:"Ethereum Mainnet",
    chainId:1,
    rpc:""
  },
  sepolia:{
    name:"Ethereum Sepolia",
    chainId:11155111,
    rpc:""
  }
};

export function getChain(name:string):ChainConfig {
  const chain = chains[name];

  if(!chain){
    throw new Error(`Unknown chain: ${name}`);
  }

  return chain;
}
