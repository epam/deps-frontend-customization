const getFileExtension = (url) => `.${url.split('.').pop()}`.toLowerCase()

export { getFileExtension }
