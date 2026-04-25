const consoleError = console.error
console.error = function (message) {
  if (
    message.name &&
    message.name.startsWith &&
    message.name.startsWith('mock')
  ) {
    return
  }

  consoleError.apply(console, arguments)
  throw typeof message === 'string' ? new Error(message) : message
}

const consoleWarn = console.warn
console.warn = function (message) {
  consoleWarn.apply(console, arguments)
  throw (typeof message === 'string') ? new Error(message) : message
}
