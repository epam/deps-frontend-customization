const customization = () => () => ({
  Field: {
    getUrl: (baseUrl) => baseUrl + '/Field.js'
  },
  UserFeedback: {
    getUrl: (baseUrl) => baseUrl + '/UserFeedback.js'
  },
  GlobalStyles: {
    getUrl: (baseUrl) => baseUrl + '/GlobalStyles.js'
  },
  GlobalMenu: {
    getUrl: (baseUrl) => baseUrl + '/GlobalMenu.js'
  },
  UserGuideDownloadButton: {
    getUrl: (baseUrl) => baseUrl + '/UserGuideDownloadButton.js'
  },
  ApplyFieldsGrouping: {
    getUrl: (baseUrl) => baseUrl + '/ApplyFieldsGrouping.js'
  },
  GetApiUrl: {
    getUrl: (baseUrl) => baseUrl + '/GetApiUrl.js'
  },
  FieldLabel: {
    getUrl: (baseUrl) => baseUrl + '/FieldLabel.js'
  },
  DownloadDropdownButton: {
    getUrl: (baseUrl) => baseUrl + '/DownloadDropdownButton.js'
  },
  ShouldHideEmptyEdFields: {
    getUrl: (baseUrl) => baseUrl + '/ShouldHideEmptyEdFields.js'
  },
  ExternalPages: {
    getUrl: (baseUrl) => baseUrl + '/ExternalPages.js'
  },
  StartTourButton: {
    getUrl: (baseUrl) => baseUrl + '/StartTourButton.js'
  }
})

export default customization
