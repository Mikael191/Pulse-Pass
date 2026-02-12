"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CATEGORY_OPTIONS, CITY_OPTIONS } from "@/lib/marketplace";

type FiltersValue = {
  q?: string;
  city?: string;
  category: string;
  when: string;
  dateFrom?: string;
  dateTo?: string;
  price: string;
  sort: string;
};

type EventsFiltersProps = {
  value: FiltersValue;
};

function FilterForm({
  value,
  onSubmit,
}: {
  value: FiltersValue;
  onSubmit?: () => void;
}) {
  return (
    <form action="/eventos" className="space-y-3" onSubmit={onSubmit}>
      <div className="space-y-1">
        <label className="label" htmlFor="filter-q">
          Busca
        </label>
        <Input id="filter-q" name="q" placeholder="Evento, artista ou local" defaultValue={value.q ?? ""} />
      </div>

      <div className="space-y-1">
        <label className="label" htmlFor="filter-city">
          Cidade
        </label>
        <Select id="filter-city" name="city" defaultValue={value.city ?? "all"}>
          <option value="all">Todas</option>
          {CITY_OPTIONS.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </Select>
      </div>

      <div className="space-y-1">
        <label className="label" htmlFor="filter-category">
          Categoria
        </label>
        <Select id="filter-category" name="category" defaultValue={value.category}>
          <option value="all">Todas</option>
          {CATEGORY_OPTIONS.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </Select>
      </div>

      <div className="space-y-1">
        <label className="label" htmlFor="filter-when">
          Data
        </label>
        <Select id="filter-when" name="when" defaultValue={value.when}>
          <option value="all">Qualquer data</option>
          <option value="today">Hoje</option>
          <option value="weekend">Fim de semana</option>
          <option value="30">Próximos 30 dias</option>
          <option value="90">Próximos 90 dias</option>
          <option value="custom">Período personalizado</option>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <label className="label" htmlFor="filter-date-from">
            De
          </label>
          <Input id="filter-date-from" type="date" name="dateFrom" defaultValue={value.dateFrom ?? ""} />
        </div>
        <div className="space-y-1">
          <label className="label" htmlFor="filter-date-to">
            Até
          </label>
          <Input id="filter-date-to" type="date" name="dateTo" defaultValue={value.dateTo ?? ""} />
        </div>
      </div>

      <div className="space-y-1">
        <label className="label" htmlFor="filter-price">
          Preço
        </label>
        <Select id="filter-price" name="price" defaultValue={value.price}>
          <option value="any">Qualquer preço</option>
          <option value="free">Grátis</option>
          <option value="up-to-100">Até R$ 100</option>
          <option value="up-to-200">Até R$ 200</option>
          <option value="above-200">Acima de R$ 200</option>
        </Select>
      </div>

      <div className="space-y-1">
        <label className="label" htmlFor="filter-sort">
          Ordenar por
        </label>
        <Select id="filter-sort" name="sort" defaultValue={value.sort}>
          <option value="relevance">Relevância</option>
          <option value="date">Data</option>
          <option value="price_asc">Menor preço</option>
          <option value="price_desc">Maior preço</option>
        </Select>
      </div>

      <Button type="submit" className="w-full">
        Aplicar filtros
      </Button>
    </form>
  );
}

export function EventsFilters({ value }: EventsFiltersProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <>
      <aside className="surface hidden p-4 lg:block">
        <FilterForm value={value} />
      </aside>

      <div className="lg:hidden">
        <Button variant="secondary" onClick={() => setIsDrawerOpen(true)}>
          Filtrar eventos
        </Button>
      </div>

      <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title="Filtros">
        <FilterForm value={value} onSubmit={() => setIsDrawerOpen(false)} />
      </Drawer>
    </>
  );
}
