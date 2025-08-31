
import React, { useState, useEffect, useCallback } from 'react';
import { LatLng } from 'leaflet';
import type { Species, NewSpecies, RedListCategory } from './types';
import { RED_LIST_CATEGORIES } from './constants';
import MapComponent from './components/MapComponent';
import SpeciesForm from './components/SpeciesForm';
import SpeciesList from './components/SpeciesList';
import { generateSpeciesImage } from './services/geminiService';
import { LogoIcon } from './components/Icons';

const App: React.FC = () => {
  const [speciesList, setSpeciesList] = useState<Species[]>([]);
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([35.6895, 139.6917]);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  useEffect(() => {
    try {
      const storedSpecies = localStorage.getItem('speciesList');
      if (storedSpecies) {
        setSpeciesList(JSON.parse(storedSpecies));
      }
    } catch (error) {
      console.error("Failed to parse species from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('speciesList', JSON.stringify(speciesList));
    } catch (error) {
      console.error("Failed to save species to localStorage", error);
    }
  }, [speciesList]);

  const handleAddSpecies = useCallback(async (newSpecies: NewSpecies) => {
    const speciesWithId: Species = {
      ...newSpecies,
      id: Date.now(),
    };
    setSpeciesList(prevList => [...prevList, speciesWithId]);
  }, []);

  const handleSelectSpecies = useCallback((species: Species | null) => {
    setSelectedSpecies(species);
    if (species) {
      setMapCenter([species.lat, species.lng]);
    }
  }, []);

  const handleGenerateImage = useCallback(async (speciesName: string, scientificName: string): Promise<string | undefined> => {
    if (!speciesName) {
      alert('まず和名を入力してください。');
      return;
    }
    setIsGeneratingImage(true);
    try {
      const imageUrl = await generateSpeciesImage(speciesName, scientificName);
      return imageUrl;
    } catch (error) {
      console.error("Error generating image:", error);
      alert('画像の生成に失敗しました。');
    } finally {
      setIsGeneratingImage(false);
    }
  }, []);

  return (
    <div className="flex h-screen font-sans text-gray-800 bg-green-50">
      <aside className="w-1/3 max-w-md h-full flex flex-col bg-white shadow-lg border-r border-gray-200">
        <header className="p-4 border-b border-gray-200 bg-white flex items-center space-x-3">
          <LogoIcon className="h-10 w-10 text-green-600" />
          <div>
            <h1 className="text-2xl font-bold text-green-800">Red Data Mapper</h1>
            <p className="text-sm text-gray-500">絶滅危惧種マッピング</p>
          </div>
        </header>
        <div className="flex-grow overflow-y-auto">
          <SpeciesForm 
            onAddSpecies={handleAddSpecies} 
            onGenerateImage={handleGenerateImage}
            isGeneratingImage={isGeneratingImage}
            categories={RED_LIST_CATEGORIES}
          />
          <SpeciesList 
            speciesList={speciesList} 
            onSelectSpecies={handleSelectSpecies}
            selectedSpecies={selectedSpecies}
          />
        </div>
      </aside>

      <main className="w-2/3 h-full">
        <MapComponent 
          speciesList={speciesList} 
          center={mapCenter} 
          selectedSpecies={selectedSpecies}
          onSelectSpecies={handleSelectSpecies}
        />
      </main>
    </div>
  );
};

export default App;
