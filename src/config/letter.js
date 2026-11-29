// Settings for the letter tool. Change these after speaking to Rent Control.
export const LETTER_CONFIG = {
  rentControlEmail: 'rentcontroldepart@gmail.com', // UNCONFIRMED: verify by phone before launch
  rentControlPhones: ['0302 670 406', '0302 670 399'],
  rentControlOfficeLine: 'Rent Control Department, Accra', // replaces [OFFICE] in the letter
  srcDeliveryEnabled: false, // turn on only once an SRC/JCR officer agrees to deliver letters
  srcDeliveryContactName: '', // shown in the consent text when enabled
  includeRentCardLine: true, // pending a legal check; when false, drop the rent card sentence
}
