# M.A.R.I. — Integrated Results Monitoring and Analysis

M.A.R.I. (Monitoramento e Análise de Resultados Integrados) is an early-stage construction management application aimed at independent engineers and small construction teams, particularly in Brazil.

## Features and status

The existing React/TypeScript interface includes dashboards, projects, schedules, Kanban, teams, finance, materials, inventory, and reports. These modules are under development; production readiness, data persistence, and the complete application build have not been independently verified.

### Concrete quantity and cost estimator

The standalone [calculator](public/quantitativos.html) estimates volumes of rectangular concrete elements, applies a user-defined procurement allowance, and calculates the indicative material cost. It runs locally in a browser, requires no dependencies or server, and provides a copyable calculation record in Portuguese.

Example: four beams, each 5 × 0.15 × 0.30 m, produce 0.90 m³ net volume. A 10% allowance gives 0.99 m³; at R$ 500/m³ the indicative cost is R$ 495. It does not account for overlapping elements, voids, labor, taxes or transport, and is not a structural design tool.

## Getting started

For the standalone tool, clone or download this repository and open `public/quantitativos.html` in a modern browser. To run the existing application, install Node.js 20 or later and execute:

```sh
npm install
npm run dev
```

Run the standalone calculator regression tests with:

```sh
node --test tests/quantitativos.test.mjs
```

## Roadmap

- Extend quantity takeoff to reinforcement, formwork and masonry.
- Improve cost breakdowns and exports.
- Add validation, accessible interfaces, and automated tests.
- Document engineering assumptions and reproducible examples.

## Contributing

Issues and pull requests with reproducible examples are welcome. Use fictional sample data; never upload client documents, personal information, credentials or confidential construction records. Include tests for changes to calculation formulas.

## Português

O M.A.R.I. é uma aplicação em desenvolvimento para gestão de obras, voltada a engenheiros e pequenas equipes. A calculadora de concreto funciona de forma independente, com dimensões em metros, margem percentual e custo em reais. Consulte as fórmulas e limitações no próprio formulário.

## License

The standalone concrete calculator and its regression tests are available under the MIT terms in [LICENSE-TOOLS](LICENSE-TOOLS). This grant does not extend to the existing application or third-party dependencies; their licensing status must be reviewed separately.
