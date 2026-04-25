# DEPS-FRONTEND-CUSTOMIZATION

Frontend customization for the Data Extraction and Processing System

## License

This project is released under the [MIT License](LICENSE). The full license text is in the `LICENSE` file at the repository root.

## How to run the project:


```
# Install dependencies
yarn

# Starts up dev server with live updates
yarn start
```

## Available scripts:

    "start"                 -> Run webpack dev server
    "build"                 -> Create production build
    "test:manual"           -> Run only edited tests with watch by default
    "test:auto"             -> Run all unit tests once and collect coverage
    "test:debug"            -> Run only edited tests with watch and ability to attach the debugger
    "test:ci"               -> Run unit tests in GitLab pipeline
    "automation:open"       -> Run all end to end tests in the browser - open browser
    "automation:run"        -> Run all end to end tests in the terminal

## JavaScript Coding Conventions

1. Adhere to StandardJS (https://standardjs.com/rules.html#javascript-standard-style)
1. Overall code style that favour easy merge conflict by putting stuff on multiple lines (e.g. destructuring assignment, HTML/JSX attributes, ternary operator, etc.)
1. JSX file have extension .jsx
1. Heavy use of ES6 goodies (async/await, operator destructuring, etc.)
   - async/await whenever possible. Wrap callback with a Promise.
   - string interpolation instead of string concatenation (e.g. const greeting = \`Hello ${name}\`)
1. Use const or let instead of var
1. Preference of using lambda function over "binding" method in JSX component
1. Group css properties into the follwing groups: (positioning, block model, topography, decoration, animations, miscellanea) . Follow the order, specifyed in the curved braces.

## Enabling/Disabling vault usage
You can enable or disable vault secret usage without modifying kubernetes yaml files. By default vault usage is set to false inside value.yaml file but we override this value with VAULT_ENABLE_DEV, VAULT_ENABLE_QA, VAULT_ENABLE_INS, VAULT_ENABLE_DEMO, VAULT_ENABLE_DS variables from Settings >> CI/CD for each environment. If you change variable value from Settings >> CI/CD you need to manually start new pipline from CI/CD >> Pipelines.
