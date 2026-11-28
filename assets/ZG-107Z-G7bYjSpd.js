import { K as withCtx, P as openBlock, R as resolveComponent, g as createVNode, h as createTextVNode, m as createStaticVNode, s as createBaseVNode, u as createElementBlock } from "./runtime-core.esm-bundler-Bu1p2fO_.js";
import { t as _plugin_vue_export_helper_default } from "./app-DshKaxXK.js";
// docs/devices/ZG-107Z.md
var _pageData = JSON.parse("{\"path\":\"/devices/ZG-107Z.html\",\"title\":\"HOBEIAN ZG-107Z\",\"lang\":\"en-US\",\"frontmatter\":{\"pageClass\":\"content-page\"},\"filePathRelative\":\"devices/ZG-107Z.md\"}");
var _sfc_main = { name: "ZG-107Z.md" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_RouteLink = resolveComponent("RouteLink");
	return openBlock(), createElementBlock("div", null, [
		_cache[8] || (_cache[8] = createBaseVNode("h1", {
			id: "hobeian-zg-107z",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#hobeian-zg-107z"
		}, [createBaseVNode("span", null, "HOBEIAN ZG-107Z")])], -1)),
		createBaseVNode("table", null, [_cache[6] || (_cache[6] = createBaseVNode("thead", null, [createBaseVNode("tr", null, [createBaseVNode("th"), createBaseVNode("th")])], -1)), createBaseVNode("tbody", null, [
			_cache[2] || (_cache[2] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Model"), createBaseVNode("td", null, "ZG-107Z")], -1)),
			createBaseVNode("tr", null, [_cache[1] || (_cache[1] = createBaseVNode("td", null, "Vendor", -1)), createBaseVNode("td", null, [createVNode(_component_RouteLink, { to: "/supported-devices/#v=HOBEIAN" }, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("HOBEIAN", -1)])]),
				_: 1
			})])]),
			_cache[3] || (_cache[3] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Description"), createBaseVNode("td", null, "TOF ranging sensor")], -1)),
			_cache[4] || (_cache[4] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Exposes"), createBaseVNode("td", null, "fill_state,tof_distance, fill_percent, fill_depth, distance_measurement,online_mode,min_set, max_set, fill_depth_max, installation_height,distance_sampling,upload_threshold, distance_calibration")], -1)),
			_cache[5] || (_cache[5] = createBaseVNode("tr", null, [createBaseVNode("td", null, "Picture"), createBaseVNode("td", null, [createBaseVNode("img", {
				src: "https://www.zigbee2mqtt.io/images/devices/ZG-107Z.png",
				alt: "HOBEIAN ZG-107Z"
			})])], -1))
		])]),
		_cache[9] || (_cache[9] = createBaseVNode("h2", {
			id: "notes",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#notes"
		}, [createBaseVNode("span", null, "Notes")])], -1)),
		_cache[10] || (_cache[10] = createBaseVNode("p", null, "The HOBEIAN ZG-107Z is a TOF ranging sensor. It measures the distance to the water surface and reports the water level in centimeters and percent. Configuration values (e.g., tank depth or installation height) are set in millimeters.", -1)),
		_cache[11] || (_cache[11] = createBaseVNode("h2", {
			id: "options",
			tabindex: "-1"
		}, [createBaseVNode("a", {
			class: "header-anchor",
			href: "#options"
		}, [createBaseVNode("span", null, "Options")])], -1)),
		createBaseVNode("p", null, [createBaseVNode("em", null, [createVNode(_component_RouteLink, { to: "/guide/configuration/devices-groups.html#specific-device-options" }, {
			default: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode("How to use device type specific configuration", -1)])]),
			_: 1
		})])]),
		_cache[12] || (_cache[12] = createStaticVNode("<ul><li><code>time_start</code>: Reply to Tuya-specific time synchronization requests: &quot;1970&quot; - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), &quot;2000&quot; - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), &quot;off&quot; - Don&#39;t reply (use if replying causes too much traffic). Default for this device: &quot;off&quot;. The value must be one of <code>1970</code>, <code>2000</code>, <code>off</code></li></ul><h2 id=\"exposes\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#exposes\"><span>Exposes</span></a></h2><h3 id=\"fill-state-enum\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#fill-state-enum\"><span>fill state (enum)</span></a></h3><p>fill_state. Value can be found in the published state on the <code>liquid_state</code> property. It&#39;s not possible to read (<code>/get</code>) or write (<code>/set</code>) this value. The possible values are: <code>low</code>, <code>normal</code>, <code>high</code>.</p><h3 id=\"fill-percent-numeric\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#fill-percent-numeric\"><span>fill percent (numeric)</span></a></h3><p>fill ratio. Value can be found in the published state on the <code>liquid_level_percent</code> property. It&#39;s not possible to read (<code>/get</code>) or write (<code>/set</code>) this value. The unit of this value is <code>%</code>.</p><h3 id=\"fiil-depth-numeric\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#fiil-depth-numeric\"><span>fiil depth (numeric)</span></a></h3><p>fiil depth. Value can be found in the published state on the <code>liquid_depth</code> property. It&#39;s not possible to read (<code>/get</code>) or write (<code>/set</code>) this value. The unit of this value is <code>m</code>. Fill depth= Max Fill Depth -TOF Distance +(Installation height - Max Fill Depth).</p><h3 id=\"tof-distance-numeric\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#tof-distance-numeric\"><span>tof distance (numeric)</span></a></h3><p>tof distance. Value can be found in the published state on the <code>tof_distance</code> property. It&#39;s not possible to read (<code>/get</code>) or write (<code>/set</code>) this value. The unit of this value is <code>m</code>. Actual measured distance value,Calibratable by configuration(distance_calibration).</p><h3 id=\"distance-calibration-numeric\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#distance-calibration-numeric\"><span>distance calibration (numeric)</span></a></h3><p>distance calibration. Value can be found in the published state on the <code>distance_calibration</code> property. It&#39;s not possible to read (<code>/get</code>) or write (<code>/set</code>) this value. The unit of this value is <code>m</code>.</p><h3 id=\"min-set-numeric\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#min-set-numeric\"><span>Min set (numeric)</span></a></h3><p>Liquid minimum percentage. Value can be found in the published state on the <code>min_set</code> property. It&#39;s not possible to read (<code>/get</code>) this value. To write (<code>/set</code>) a value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;min_set&quot;: VALUE}</code>. The minimal value is <code>0</code> and the maximum value is <code>100</code>. The unit of this value is <code>%</code>.</p><h3 id=\"max-set-numeric\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#max-set-numeric\"><span>Max set (numeric)</span></a></h3><p>Liquid maximum percentage. Value can be found in the published state on the <code>max_set</code> property. It&#39;s not possible to read (<code>/get</code>) this value. To write (<code>/set</code>) a value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;max_set&quot;: VALUE}</code>. The minimal value is <code>0</code> and the maximum value is <code>100</code>. The unit of this value is <code>%</code>.</p><h3 id=\"fill-depth-max-numeric\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#fill-depth-max-numeric\"><span>Fill depth max (numeric)</span></a></h3><p>Distance from sensor to liquid surface. Value can be found in the published state on the <code>liquid_depth_max</code> property. It&#39;s not possible to read (<code>/get</code>) this value. To write (<code>/set</code>) a value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;liquid_depth_max&quot;: VALUE}</code>. The minimal value is <code>0.1</code> and the maximum value is <code>2</code>. The unit of this value is <code>m</code>.</p><h3 id=\"installation-height-numeric\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#installation-height-numeric\"><span>Installation height (numeric)</span></a></h3><p>Distance from sensor to bottom of the tank. Value can be found in the published state on the <code>installation_height</code> property. It&#39;s not possible to read (<code>/get</code>) this value. To write (<code>/set</code>) a value publish a message to topic <code>zigbee2mqtt/FRIENDLY_NAME/set</code> with payload <code>{&quot;installation_height&quot;: VALUE}</code>. The minimal value is <code>0.1</code> and the maximum value is <code>3</code>. The unit of this value is <code>m</code>.</p><h3 id=\"distance-measurement-enum\" tabindex=\"-1\"><a class=\"header-anchor\" href=\"#distance-measurement-enum\"><span>distance measurement (enum)</span></a></h3><p>distance measurement. Value can be found in the published state on the <code>distance_measurement</code> property. It&#39;s not possible to write (<code>/set</code>) this value. Actively test distance information; online mode needs to be enabled.</p>", 22))
	]);
}
var ZG_107Z_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render]]);
export { _pageData, ZG_107Z_default as default };
