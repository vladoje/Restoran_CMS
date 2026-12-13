'use client';

import MojColorPicker from './MojColorPicker';

import 'react-fontpicker-ts/dist/index.css';
import './fontPicker.css';
import { FontSize, FontStyle, MojFontPicker, Text } from './EditText';
import { Border, BorderRadius, Margin, Padding, Poravnanje, Shadow } from './EditOtherProps';
import { useSelectMode } from '@/app/_context/CMSContext/selectElementStore';

import { useSidebarState } from './useSidebarState';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function Sidebar() {
  const {selectedElementId,deselectElement} = useSelectMode();
  const pathname = usePathname();

  
  
  useEffect(() => {
    // Resetuj odabrani element
    deselectElement();
    
    // Po potrebi resetuj i ostale podatke editora
  }, [pathname,deselectElement]);
  
  if (!selectedElementId) return null;
  return <SidebarWrapper key={selectedElementId} selectedElementId={selectedElementId} />;
}

export function SidebarWrapper({ selectedElementId }: { selectedElementId: string }) {
  const state = useSidebarState(selectedElementId);

  return (
    <aside className="w-75 shrink-0 overflow-y-auto border-r border-gray-200 bg-gray-50 px-4 py-5">
      <div className="space-y-4">
        {/* TEKST */}
        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-900">Tekst</h2>
            <span className="text-xs text-gray-400">Tipografija</span>
          </div>

          <div className="space-y-4">
            <Text text={state.text} setText={state.setText} />

            <MojFontPicker font={state.font} setFont1={state.setFont} />

            <FontSize size={state.size} setSize={state.setSize} />

            <FontStyle
              isCheckedBold={state.isCheckedBold}
              isCheckedItalic={state.isCheckedItalic}
              setIsCheckedBold={state.setIsCheckedBold}
              setIsCheckedItalic={state.setIsCheckedItalic}
            />

            <div className="border-t border-gray-100 pt-4">
              <MojColorPicker
                color={state.textColor}
                setColor={state.setTextColor}
                label="Boja teksta"
              />
            </div>
          </div>
        </section>

        {/* POZADINA */}
        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-gray-900">Pozadina</h2>
          </div>

          <MojColorPicker
            color={state.backgroundColor}
            setColor={state.setBackgroundColor}
            label="Boja pozadine"
          />
        </section>

        {/* OKVIR */}
        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-gray-900">Okvir</h2>
            <p className="mt-0.5 text-xs text-gray-400">Obrub i zaobljenje</p>
          </div>

          <div className="space-y-4">
            <Border
              borderWidth={state.borderWidth}
              setBorderWidth={state.setBorderWidth}
              borderStyle={state.borderStyle}
              setBorderStyle={state.setBorderStyle}
            />
            <BorderRadius
              borderRadius={state.borderRadius}
              setBorderRadius={state.setBorderRadius}
            />

            <MojColorPicker
              color={state.borderColor}
              setColor={state.setBorderColor}
              label="Boja obruba"
            />
          </div>
        </section>

        {/* RAZMAK */}
        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-gray-900">Razmak</h2>
            <p className="mt-0.5 text-xs text-gray-400">
              Unutrašnji i spoljašnji razmak
            </p>
          </div>

          <div className="space-y-4">
            <Padding
              top={state.paddingTop}
              setTop={state.setPaddingTop}
              right={state.paddingRight}
              setRight={state.setPaddingRight}
              bottom={state.paddingBottom}
              setBottom={state.setPaddingBottom}
              left={state.paddingLeft}
              setLeft={state.setPaddingLeft}
            />

            <Margin
              top={state.marginTop}
              setTop={state.setMarginTop}
              right={state.marginRight}
              setRight={state.setMarginRight}
              bottom={state.marginBottom}
              setBottom={state.setMarginBottom}
              left={state.marginLeft}
              setLeft={state.setMarginLeft}
            />
          </div>
        </section>

        {/* PORAVNANJE */}
        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-gray-900">Poravnanje</h2>
          </div>

          <Poravnanje
            poravnanje={state.poravnanje}
            setPoravnanje={state.setPoravnanje}
          />
        </section>

        {/* SJENKE */}
        <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-gray-900">Sjenke</h2>
            <p className="mt-0.5 text-xs text-gray-400">Dubina i boja sjenke</p>
          </div>

          <div className="space-y-4">
            <Shadow
              x={state.shadowX}
              setX={state.setShadowX}
              y={state.shadowY}
              setY={state.setShadowY}
              blur={state.shadowBlur}
              setBlur={state.setShadowBlur}
              spread={state.shadowSpread}
              setSpread={state.setShadowSpread}
              enabled={state.shadowEnabled}
              setEnabled={state.setShadowEnabled}
            />

            {state.shadowEnabled && (
              <MojColorPicker
                color={state.shadowColor}
                setColor={state.setShadowColor}
                label="Boja sjenke"
              />
            )}
          </div>
        </section>

        <div className="h-4" />
      </div>
    </aside>
  );
}
