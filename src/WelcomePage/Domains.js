import { ExtractionType } from '@/common/enums/ExtractionType'
import { DocumentType } from '@/common/models/DocumentType'

const Domains = {
  INSURANCE: 'Insurance',
  FINANCE: 'Finance',
  OIL_N_GAS: 'Oil & Gas',
  HEALTHCARE: 'Healthcare',
  RETAIL: 'Retail',
  OTHER: 'Other'
}

const DomainsDocumentTypes = {
  [Domains.FINANCE]: [
    new DocumentType('BankChecks', 'Bank Checks', ExtractionType.ML),
    new DocumentType('Invoice', 'Invoice', ExtractionType.ML),
    new DocumentType('8606', '8606'),
    new DocumentType('TaxExemptionForm', 'Tax Exemption Form')
  ],
  [Domains.HEALTHCARE]: [
    new DocumentType('Prior_Authorization_Form', 'Prior Authorization Form')
  ],
  [Domains.INSURANCE]: [
    new DocumentType('Passport', 'Passport'),
    new DocumentType('Benefeciaries_Template', 'Beneficiaries Template'),
    new DocumentType('ACORD_130', 'ACORD 130'),
    new DocumentType('ACORD_131', 'ACORD 131'),
    new DocumentType('ACORD_126', 'ACORD_126'),
    new DocumentType('ACORD_25', 'ACORD 25'),
    new DocumentType('SSA-89', 'SSA-89'),
    new DocumentType('Insurance_Form_Template', 'Insurance Form Template')
  ],
  [Domains.OIL_N_GAS]: [],
  [Domains.OTHER]: [],
  [Domains.RETAIL]: [
    new DocumentType('tlf', 'TLF'),
    new DocumentType('Invoice', 'Invoice', ExtractionType.ML),
    new DocumentType('sample-retail-claim-form', 'Claim Form')
  ]
}

export {
  Domains,
  DomainsDocumentTypes
}
