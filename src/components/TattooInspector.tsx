import { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Crosshair,
  Download,
  Layers,
  Loader2,
  Package,
  Sparkles,
  Sun,
  Type,
} from 'lucide-react';
import {
  TATTOO_NEON_THEME_ORDER,
  TATTOO_NEON_THEMES,
  TATTOO_SHOP_NAME_PRESETS,
  TattooLightingPreset,
  TattooSectionMode,
  TattooVenueMetrics,
  TattooVisibilityOptions,
} from '../tattoo/tattooShopSpecs';

interface TattooInspectorProps {
  options: TattooVisibilityOptions;
  metrics: TattooVenueMetrics | null;
  onChangeOptions: (updater: (prev: TattooVisibilityOptions) => TattooVisibilityOptions) => void;
  onFocusStationCloseup: () => void;
  onExportGlb: (mode: TattooSectionMode) => void;
  onExportUnityZip: () => void;
  exportingGlb: boolean;
  exportingZip: boolean;
}

const TATTOO_LIGHTING_PRESETS: Array<{ id: TattooLightingPreset; label: string; desc: string }> = [
  { id: 'vice_sunset', label: 'Vice Sunset (GTA 6)', desc: 'Coral-gold Leonida sunset + electric neon & wet puddles' },
  { id: 'vice_midnight', label: 'Vice Midnight Neon', desc: 'Deep tropical night with blazing blade sign & streetlamps' },
  { id: 'leonida_noon', label: 'Leonida Coastal Noon', desc: 'Sun-drenched beach daylight & crisp awning shadows' },
  { id: 'work_inspection', label: 'Studio Inspection', desc: 'Uniform high-CRI visibility across flash walls & stations' },
  { id: 'bake_clay', label: 'Bake Clay GI', desc: 'Neutral clay bounce & lightmap anchor verification' },
];

export function TattooInspector({
  options,
  metrics,
  onChangeOptions,
  onFocusStationCloseup,
  onExportGlb,
  onExportUnityZip,
  exportingGlb,
  exportingZip,
}: TattooInspectorProps) {
  const [hierarchyOpen, setHierarchyOpen] = useState(false);
  const activeTheme = TATTOO_NEON_THEMES[options.neonTheme];

  const toggleBool = (
    key:
      | 'roofCutaway'
      | 'frontWallCutaway'
      | 'showStationsAndGear'
      | 'showFlashAndDecor'
      | 'showNeonSignage'
      | 'showExteriorStreet',
  ) => {
    onChangeOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <aside className="w-[312px] shrink-0 h-full overflow-y-auto bg-[#12161f] border-l border-zinc-800/90 text-zinc-200 flex flex-col divide-y divide-zinc-800/80">
      {/* 0. Custom Parlor Name (Updates All 3D Neon Marquee, Window, Rug & Interior Signs Live) */}
      <section className="p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Type className="w-4 h-4 text-pink-400" />
            <h2 className="text-xs font-semibold tracking-wide text-zinc-100">
              Shop Name &amp; Signage
            </h2>
          </div>
          <span className="text-[10px] font-mono text-zinc-400">Live 3D</span>
        </div>

        <input
          type="text"
          aria-label="Tattoo Shop Name"
          data-testid="tattoo-shop-name-input"
          maxLength={22}
          value={options.shopName}
          onChange={(e) =>
            onChangeOptions((p) => ({ ...p, shopName: e.target.value.toUpperCase() }))
          }
          placeholder="ENTER SHOP NAME..."
          className="w-full px-2.5 py-1.5 rounded bg-zinc-950 border border-zinc-700/90 focus:border-pink-500 focus:outline-none text-xs font-semibold tracking-wider text-white uppercase placeholder:text-zinc-600"
        />

        <div className="grid grid-cols-2 gap-1.5">
          {TATTOO_SHOP_NAME_PRESETS.map((presetName) => {
            const isCurrent = options.shopName.trim().toUpperCase() === presetName;
            return (
              <button
                key={presetName}
                type="button"
                onClick={() => onChangeOptions((p) => ({ ...p, shopName: presetName }))}
                className={`px-2 py-1 rounded text-[10px] font-medium border transition-colors cursor-pointer truncate ${
                  isCurrent
                    ? 'bg-pink-500/20 border-pink-500/60 text-pink-100'
                    : 'bg-zinc-900/70 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                {presetName}
              </button>
            );
          })}
        </div>
      </section>

      {/* 1. Unity 6 Baked-Lighting Export */}
      <section className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4 text-pink-400" />
            <h2 className="text-xs font-semibold tracking-wide text-zinc-100">
              Unity 6 Baked GI Export
            </h2>
          </div>
          <span className="text-[11px] font-mono text-zinc-400">1u = 1m</span>
        </div>

        <p className="text-[11px] leading-relaxed text-zinc-400">
          Exports {options.shopName.trim() || 'BLACK PALM'} Tattoo &amp; Piercing with exterior Art
          Deco storefront, 4 tattoo stations, flash galleries, autoclave room, and Unity 6 Lightmap
          UV2 setup.
        </p>

        <button
          type="button"
          onClick={onExportUnityZip}
          disabled={exportingZip || exportingGlb}
          data-testid="tattoo-export-zip-btn"
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded text-xs font-semibold bg-pink-600 hover:bg-pink-500 disabled:opacity-60 text-white transition-colors cursor-pointer"
        >
          {exportingZip ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Package className="w-3.5 h-3.5" />
          )}
          <span>Download Unity 6 AAA Kit ZIP</span>
        </button>

        <div className="space-y-1.5">
          <div className="text-[11px] font-medium text-zinc-400">Single .GLB Export</div>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { mode: 'interior', label: 'Interior' },
                { mode: 'exterior', label: 'Exterior' },
                { mode: 'full', label: 'Full' },
              ] as Array<{ mode: TattooSectionMode; label: string }>
            ).map((item) => (
              <button
                key={item.mode}
                type="button"
                onClick={() => onExportGlb(item.mode)}
                disabled={exportingGlb || exportingZip}
                data-testid={`tattoo-export-glb-${item.mode}-btn`}
                className="flex items-center justify-center gap-1 py-1.5 px-2 rounded text-[11px] font-medium bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-zinc-200 disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Download className="w-3 h-3 text-pink-400 shrink-0" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Neon Palette & Parlor Signage */}
      <section className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-pink-400" />
            <h2 className="text-xs font-semibold tracking-wide text-zinc-100">
              Neon Color Palette
            </h2>
          </div>
          <span className="text-[10px] font-mono text-zinc-400">HDR Bloom</span>
        </div>

        <div className="grid grid-cols-1 gap-1.5">
          {TATTOO_NEON_THEME_ORDER.map((themeId) => {
            const theme = TATTOO_NEON_THEMES[themeId];
            const active = options.neonTheme === themeId;
            return (
              <button
                key={themeId}
                type="button"
                onClick={() => onChangeOptions((p) => ({ ...p, neonTheme: themeId }))}
                data-testid={`tattoo-neon-${themeId}`}
                className={`flex items-center justify-between text-left px-2.5 py-1.5 rounded border text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-pink-500/15 border-pink-500/60 text-pink-100'
                    : 'bg-zinc-900/70 border-zinc-800/90 text-zinc-300 hover:border-zinc-700 hover:text-white'
                }`}
              >
                <span>{theme.label}</span>
                <span className="flex items-center gap-1">
                  <span
                    className="w-2.5 h-2.5 rounded-sm border border-white/20"
                    style={{ backgroundColor: theme.primaryCss }}
                  />
                  <span
                    className="w-2.5 h-2.5 rounded-sm border border-white/20"
                    style={{ backgroundColor: theme.secondaryCss }}
                  />
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-[10px] leading-snug text-zinc-400">{activeTheme.shortDesc}</p>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-zinc-400">Neon Tube Output</span>
            <span className="font-mono tabular-nums text-zinc-200">
              {Math.round(options.neonIntensity * 100)}%
            </span>
          </div>
          <input
            type="range"
            aria-label="Neon Tube Output"
            min={0.5}
            max={1.7}
            step={0.05}
            value={options.neonIntensity}
            onChange={(e) =>
              onChangeOptions((p) => ({ ...p, neonIntensity: Number(e.target.value) }))
            }
            data-testid="tattoo-neon-intensity"
            className="w-full accent-pink-500 cursor-pointer"
          />
        </div>

        <button
          type="button"
          onClick={onFocusStationCloseup}
          data-testid="tattoo-focus-station-btn"
          className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded text-[11px] font-medium bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-zinc-100 transition-colors cursor-pointer"
        >
          <Crosshair className="w-3.5 h-3.5 text-pink-400 shrink-0" />
          <span>Inspect Coil Machine &amp; Station 1</span>
        </button>
      </section>

      {/* 3. Parlor Architecture & Layer Toggles */}
      <section className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-pink-400" />
          <h2 className="text-xs font-semibold tracking-wide text-zinc-100">
            Shop Layers &amp; Cutaways
          </h2>
        </div>

        <div className="space-y-1.5">
          {(
            [
              { key: 'roofCutaway', label: 'Roof & Spiral HVAC Cutaway' },
              { key: 'frontWallCutaway', label: 'Vice Blvd Facade Cutaway' },
              { key: 'showStationsAndGear', label: '4 Artist Stations & Autoclave' },
              { key: 'showFlashAndDecor', label: 'Flash Walls, Reception & Lounge' },
              { key: 'showNeonSignage', label: 'Exterior Blade & Interior Neon' },
              { key: 'showExteriorStreet', label: 'Wet Boulevard, Palms & Bike' },
            ] as const
          ).map((item) => {
            const checked = options[item.key];
            return (
              <label
                key={item.key}
                className="flex items-center justify-between py-1 text-xs text-zinc-300 cursor-pointer hover:text-white"
              >
                <span>{item.label}</span>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleBool(item.key)}
                  data-testid={`tattoo-toggle-${item.key}`}
                  className="h-3.5 w-3.5 accent-pink-500 rounded cursor-pointer"
                />
              </label>
            );
          })}
        </div>
      </section>

      {/* 4. GTA 6 Time-of-Day & Lighting Presets */}
      <section className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Sun className="w-4 h-4 text-pink-400" />
          <h2 className="text-xs font-semibold tracking-wide text-zinc-100">
            GTA 6 Atmosphere &amp; Lighting
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-1.5">
          {TATTOO_LIGHTING_PRESETS.map((preset) => {
            const active = options.lightingPreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onChangeOptions((p) => ({ ...p, lightingPreset: preset.id }))}
                data-testid={`tattoo-lighting-${preset.id}`}
                className={`text-left px-2.5 py-1.5 rounded border transition-colors cursor-pointer ${
                  active
                    ? 'bg-pink-500/15 border-pink-500/50 text-pink-100'
                    : 'bg-zinc-900/70 border-zinc-800/90 text-zinc-300 hover:border-zinc-700'
                }`}
              >
                <div className="text-xs font-medium">{preset.label}</div>
                <div className="text-[10px] text-zinc-400">{preset.desc}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. Collapsible Static Hierarchy */}
      <section className="p-4">
        <button
          type="button"
          onClick={() => setHierarchyOpen((o) => !o)}
          className="w-full flex items-center justify-between text-xs font-semibold tracking-wide text-zinc-300 hover:text-white cursor-pointer"
        >
          <span>Scene Hierarchy ({metrics?.groups.length ?? 0})</span>
          {hierarchyOpen ? (
            <ChevronDown className="w-3.5 h-3.5" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5" />
          )}
        </button>

        {hierarchyOpen && metrics && (
          <div className="mt-2.5 space-y-1">
            {metrics.groups.map((grp) => (
              <div
                key={grp.name}
                className="flex items-center justify-between text-[11px] py-1 border-b border-zinc-800/60 last:border-b-0"
              >
                <span className="truncate text-zinc-300 pr-2" title={grp.name}>
                  {grp.name}
                </span>
                <span className="font-mono tabular-nums text-zinc-400 shrink-0">
                  {grp.triangles.toLocaleString()} △
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </aside>
  );
}
