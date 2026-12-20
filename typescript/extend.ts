interface BasicAddress {
  name?: string;
  street: string;
  city: string;
  country: string;
  postalCode: string;
}
interface AddressWithUnit extends BasicAddress {

  unit: string;
  
}
type Address  = BasicAddress & {
  unit:string;
}