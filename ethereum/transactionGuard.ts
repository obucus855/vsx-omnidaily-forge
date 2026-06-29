export interface TransactionCheck {
  chainId:number;
  to:string;
  value:string;
  simulated:boolean;
}

export function validateTransaction(
  tx:TransactionCheck
):boolean {

  if(!tx.chainId){
    return false;
  }

  if(!tx.to){
    return false;
  }

  if(!tx.simulated){
    throw new Error(
      "Transaction must be simulated before approval"
    );
  }

  return true;
}
