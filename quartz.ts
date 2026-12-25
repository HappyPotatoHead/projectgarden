import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import * as ExternalPlugin from "./.quartz/plugins"

ExternalPlugin.Explorer({
    mapFn: (node) => {
        node.displayName = node.displayName.toLowerCase()
        return node
    },
    order: ["filter", "map", "sort"],
})

const config = await loadQuartzConfig()
const layout = await loadQuartzLayout()

export default config
export { layout }
