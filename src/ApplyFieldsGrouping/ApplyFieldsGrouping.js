/**
 * Example of usage:
 * if (documentTypeCode === {some custom documentType code}) {
 *   return possibleGroupTypes.{one of allowed grouping types})
 * }
 */

const ApplyFieldsGrouping = ({
  documentTypeCode,
  possibleGroupTypes
}) => {
  if (documentTypeCode === 'Spec_claim_table') {
    return possibleGroupTypes.SET_INDEX
  }
}

export default () => ApplyFieldsGrouping
