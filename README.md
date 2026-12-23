# CyberRisk Manager

Gestión de riesgos de seguridad: valora activos, aplica controles de ISO 27002 y del ENS, y recalcula el riesgo residual. Es un prototipo hecho con Google AI Studio. **Todos los datos son sintéticos.**

![Análisis de riesgos](docs/captura.png)

## Problema

En una hoja de cálculo se pierde la relación entre activo, amenaza, control y riesgo residual. Aquí, al cambiar un control, se ve su efecto en el riesgo.

## Cómo calcula

1. **Valor del activo:** suma de cinco dimensiones: confidencialidad, integridad, disponibilidad, autenticidad y trazabilidad.
2. **Filtro:** el activo pasa a la fase II si suma 13 o más, o si alguna dimensión vale 4.
3. **Riesgo intrínseco:** impacto × probabilidad.
4. **Riesgo residual:** cada control resta impacto, probabilidad o ambos. Ninguno de los dos baja de 1.

## Decisiones de diseño

- **El cálculo no usa IA.** Un riesgo tiene que dar siempre el mismo resultado y poder explicarse en una auditoría.
- **El residual nunca llega a cero.** Un control reduce el riesgo, no lo elimina.
- **Las cinco dimensiones son las del ENS,** así que la misma valoración sirve para ENS e ISO.

Los controles siguen la numeración de ISO/IEC 27002:2022 y del [Real Decreto 311/2022](https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191).

## Cómo ejecutarlo

Necesitas Node.js 20 o superior.

```bash
npm install
npm run dev
```

## Límites

- Los pesos de reducción de cada control son ilustrativos.
- Los datos viven en memoria y se pierden al recargar.
- El panel inicial usa series de ejemplo; no se recalcula con los riesgos que edites.

## Tecnología

React, TypeScript, Vite, Tailwind CSS y Recharts.
