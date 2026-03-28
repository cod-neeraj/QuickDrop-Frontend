import React, { useState } from "react";
import { SlidersHorizontal } from "lucide-react";

type Filters = {
  attributes?: Record<string, string[]>;
  colors?: string[];
  brands?: string[];
};

interface FilterSidebarProps {
  filters: Filters;
  onApply: (filters: {
    attributesQuery: string;
    minPrice: number;
    maxPrice: number;
    distance: number;
  }) => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, onApply }) => {
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [distance, setDistance] = useState(5);
  const [selectedAttributes, setSelectedAttributes] = useState<Record<string, string[]>>({});
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  const handleAttributeToggle = (key: string, value: string) => {
    setSelectedAttributes((prev) => {
      const existing = prev[key] || [];
      const updated = existing.includes(value)
        ? existing.filter((v) => v !== value)
        : [...existing, value];
      return { ...prev, [key]: updated };
    });
  };

  const handleApply = () => {
    const allSelected = [
      ...Object.values(selectedAttributes).flat(),
      ...selectedColors,
      ...selectedBrands,
    ];

    onApply({
      attributesQuery: allSelected.join(" "),
      minPrice,
      maxPrice,
      distance,
    });
  };

  return (
    <aside className="w-full lg:w-72 bg-white border rounded-xl p-5 space-y-6 shadow-sm">

      <div className="flex items-center gap-2 border-b pb-3">
        <SlidersHorizontal className="h-5 w-5 text-blue-600" />
        <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
      </div>

      {/* Attributes */}
      {filters.attributes && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Attributes</p>
          {Object.entries(filters.attributes).map(([key, values]) => (
            <div key={key} className="mb-3">
              <p className="text-xs uppercase text-gray-500 mb-1">{key}</p>
              <div className="flex flex-wrap gap-2">
                {values.map((val) => {
                  const active = selectedAttributes[key]?.includes(val);
                  return (
                    <button
                      key={val}
                      onClick={() => handleAttributeToggle(key, val)}
                      className={`px-3 py-1 rounded-full text-xs border transition ${
                        active
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-gray-50 hover:bg-gray-100"
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Colors */}
      {filters.colors && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Colors</p>
          <div className="flex gap-2">
            {filters.colors.map((color) => {
              const active = selectedColors.includes(color);
              return (
                <div
                  key={color}
                  onClick={() =>
                    setSelectedColors((prev) =>
                      prev.includes(color)
                        ? prev.filter((c) => c !== color)
                        : [...prev, color]
                    )
                  }
                  className={`w-6 h-6 rounded-full border cursor-pointer ${
                    active ? "ring-2 ring-blue-600" : ""
                  }`}
                  style={{ backgroundColor: color }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Brands */}
      {filters.brands && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Brands</p>
          <div className="flex flex-wrap gap-2">
            {filters.brands.map((brand) => {
              const active = selectedBrands.includes(brand);
              return (
                <button
                  key={brand}
                  onClick={() =>
                    setSelectedBrands((prev) =>
                      prev.includes(brand)
                        ? prev.filter((b) => b !== brand)
                        : [...prev, brand]
                    )
                  }
                  className={`px-3 py-1 rounded-full text-xs border transition ${
                    active
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-gray-50 hover:bg-gray-100"
                  }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Price */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Price Range</p>
        <div className="flex gap-2">
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
            className="w-full border rounded-md px-2 py-1 text-sm"
          />
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full border rounded-md px-2 py-1 text-sm"
          />
        </div>
      </div>

      {/* Distance */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Distance (km)</p>
        <input
          type="range"
          min={1}
          max={15}
          value={distance}
          onChange={(e) => setDistance(Number(e.target.value))}
          className="w-full accent-blue-600"
        />
        <p className="text-xs text-gray-500 mt-1">{distance} km</p>
      </div>

      <button
        onClick={handleApply}
        className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
      >
        Apply Filters
      </button>
    </aside>
  );
};
