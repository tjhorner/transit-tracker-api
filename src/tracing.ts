import { PrometheusExporter } from "@opentelemetry/exporter-prometheus"
import { RuntimeNodeInstrumentation } from "@opentelemetry/instrumentation-runtime-node"
import { NodeSDK } from "@opentelemetry/sdk-node"

const otelSDK = new NodeSDK({
  metricReader: new PrometheusExporter({
    port: 9090,
  }),
  instrumentations: [new RuntimeNodeInstrumentation()],
})

export default otelSDK
