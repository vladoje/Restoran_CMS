import { Dispatch, SetStateAction, useState } from "react";



type ShadowProps = {
  x: string;
  setX: Dispatch<SetStateAction<string>>;
  y: string;
  setY: Dispatch<SetStateAction<string>>;
  blur: string;
  setBlur: Dispatch<SetStateAction<string>>;
  spread: string;
  setSpread: Dispatch<SetStateAction<string>>;
  enabled: boolean;
  setEnabled: Dispatch<SetStateAction<boolean>>;
};

export function Shadow({
  x,
  setX,
  y,
  setY,
  blur,
  setBlur,
  spread,
  setSpread,
  enabled,
  setEnabled,
}: ShadowProps) {
  const controls = [
    { label: "Horizontalni pomak", value: x, setter: setX, min: -30, max: 30 },
    { label: "Vertikalni pomak", value: y, setter: setY, min: -30, max: 30 },
    { label: "Zamućenje", value: blur, setter: setBlur, min: 0, max: 50 },
    { label: "Širenje", value: spread, setter: setSpread, min: -20, max: 20 },
  ];

  return (
    <div className="space-y-4">
      <label className="flex items-center justify-between text-sm text-gray-600">
        Uključi sjenku
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => setEnabled(e.target.checked)}
        />
      </label>

      {enabled && (
        <>
          {controls.map((control) => (
            <div key={control.label}>
              <label className="flex justify-between text-xs text-gray-500">
                {control.label}
                <span>{control.value}</span>
              </label>

              <input
                type="range"
                min={control.min}
                max={control.max}
                value={control.value ? Number.parseInt(control.value) || 0 : 0}
                onChange={(e) =>
                  control.setter(`${e.target.value}px`)
                }
                className="w-full"
              />
            </div>
          ))}
        </>
      )}
    </div>
  );
}


export function Poravnanje({
  poravnanje,
  setPoravnanje,
}: {
  poravnanje: string;
  setPoravnanje: Dispatch<SetStateAction<string>>;
}) {
  return (
    <select
      value={poravnanje}
      onChange={(e) => setPoravnanje(e.target.value)}
      className="w-full border rounded-md p-2 text-sm"
    >
      <option value="left">Lijevo</option>
      <option value="center">Centar</option>
      <option value="right">Desno</option>
    </select>
  );
}


type SpacingProps = {
  top: string;
  setTop: Dispatch<SetStateAction<string>>;
  right: string;
  setRight: Dispatch<SetStateAction<string>>;
  bottom: string;
  setBottom: Dispatch<SetStateAction<string>>;
  left: string;
  setLeft: Dispatch<SetStateAction<string>>;
};

function SpacingControl({
  label,
  top,
  setTop,
  right,
  setRight,
  bottom,
  setBottom,
  left,
  setLeft,
}: SpacingProps & { label: string }) {
  const sides = [
    { name: "Gore", value: top, setter: setTop },
    { name: "Desno", value: right, setter: setRight },
    { name: "Dolje", value: bottom, setter: setBottom },
    { name: "Lijevo", value: left, setter: setLeft },
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-xs font-medium text-gray-600">{label}</h3>

      {sides.map((side) => (
        <div key={side.name}>
          <label className="flex justify-between text-xs text-gray-500">
            {side.name}
            <span>{side.value}</span>
          </label>

          <input
            type="range"
            min="0"
            max="48"
            value={side.value ? Number.parseInt(side.value) || 0 : 0}
            onChange={(e) => side.setter(`${e.target.value}px`)}
            className="w-full"
          />
        </div>
      ))}
    </div>
  );
}

export function Margin(props: SpacingProps) {
  return <SpacingControl label="Margin" {...props} />;
}

export function Padding(props: SpacingProps) {
  return <SpacingControl label="Padding" {...props} />;
}



type BorderProps = {
  borderTopWidth: string;
  setBorderTopWidth: Dispatch<SetStateAction<string>>;
  borderRightWidth: string;
  setBorderRightWidth: Dispatch<SetStateAction<string>>;
  borderBottomWidth: string;
  setBorderBottomWidth: Dispatch<SetStateAction<string>>;
  borderLeftWidth: string;
  setBorderLeftWidth: Dispatch<SetStateAction<string>>;
  borderStyle: string;
  setBorderStyle: Dispatch<SetStateAction<string>>;
};

export function Border({
  borderTopWidth,
  setBorderTopWidth,
  borderRightWidth,
  setBorderRightWidth,
  borderBottomWidth,
  setBorderBottomWidth,
  borderLeftWidth,
  setBorderLeftWidth,
  borderStyle,
  setBorderStyle,
}: BorderProps) {

  const allWidths = [
    borderTopWidth,
    borderRightWidth,
    borderBottomWidth,
    borderLeftWidth,
  ];

  const getValue = (value: string) =>
    Number.parseInt(value) || 0;

  const setAllWidths = (value: string) => {
    const width = `${value}px`;

    setBorderTopWidth(width);
    setBorderRightWidth(width);
    setBorderBottomWidth(width);
    setBorderLeftWidth(width);
  };

  const sliders = [
    {
      label: "Gore",
      value: borderTopWidth,
      setter: setBorderTopWidth,
    },
    {
      label: "Desno",
      value: borderRightWidth,
      setter: setBorderRightWidth,
    },
    {
      label: "Dolje",
      value: borderBottomWidth,
      setter: setBorderBottomWidth,
    },
    {
      label: "Lijevo",
      value: borderLeftWidth,
      setter: setBorderLeftWidth,
    },
  ];



// Unutar Border komponente:
const [separateBorders, setSeparateBorders] = useState<boolean>(false);

return (
  <div className="space-y-3">

    {/* Zajednička debljina */}
    <div>
      <div className="mb-1 flex items-center justify-between">
        <label className="text-xs text-gray-500">
          Debljina obruba
        </label>

        <button
          type="button"
          onClick={() => setSeparateBorders(prev => !prev)}
          className={`rounded-md px-2 py-1 text-xs transition ${
            separateBorders
              ? "bg-blue-100 text-blue-600"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {separateBorders ? "Spoji strane" : "Odvojeno"}
        </button>
      </div>

      {!separateBorders && (
        <>
          <label className="flex justify-end text-xs text-gray-400">
            {allWidths.every(w => w === allWidths[0])
              ? borderTopWidth
              : "Različito"}
          </label>

          <input
            type="range"
            min="0"
            max="10"
            value={
              allWidths.every(w => w === allWidths[0])
                ? getValue(borderTopWidth)
                : 0
            }
            onChange={(e) => setAllWidths(e.target.value)}
            className="w-full"
          />
        </>
      )}
    </div>

    {/* Pojedinačne strane */}
    {separateBorders && (
      <div className="space-y-3 rounded-lg bg-gray-50 p-3">
        {sliders.map((slider) => (
          <div key={slider.label}>
            <label className="flex justify-between text-xs text-gray-500">
              {slider.label}
              <span>{slider.value}</span>
            </label>

            <input
              type="range"
              min="0"
              max="10"
              value={getValue(slider.value)}
              onChange={(e) =>
                slider.setter(`${e.target.value}px`)
              }
              className="w-full"
            />
          </div>
        ))}
      </div>
    )}

    {/* Stil obruba ostaje isti */}
    <div>
      <label className="mb-1 block text-xs text-gray-500">
        Stil obruba
      </label>

      <select
        value={borderStyle}
        onChange={(e) => setBorderStyle(e.target.value)}
        className="w-full rounded-lg border border-gray-200 bg-white p-2 text-sm"
      >
        <option value="none">Bez obruba</option>
        <option value="solid">Puna linija</option>
        <option value="dashed">Isprekidana linija</option>
        <option value="dotted">Tačkasta linija</option>
        <option value="double">Dvostruka linija</option>
        <option value="groove">Groove</option>
        <option value="ridge">Ridge</option>
        <option value="inset">Inset</option>
        <option value="outset">Outset</option>
      </select>
    </div>

  </div>
);

}
export function BorderRadius({
  borderRadius,
  setBorderRadius,
}: {
  borderRadius: string;
  setBorderRadius: Dispatch<SetStateAction<string>>;
}) {
  return (
    <div>
      <label className="text-xs text-gray-500 flex justify-between">
        Border radius
        <span>{borderRadius}</span>
      </label>
      <input
        value={Number.parseInt(borderRadius) || 0}
        onChange={(e) => setBorderRadius(`${e.target.value}px`)}
        type="range"
        min="0"
        max="30"
        className="w-full"
      />
    </div>
  );
}