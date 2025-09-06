"use client";
import { useGetAllUsersGraphQL } from "@/services/graph/queryhooks/auth";
import CharacterCard from "@/components/CharacterCard";

export default function Home() {
  const { data, isLoading, error } = useGetAllUsersGraphQL();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading characters...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-red-500">Error loading characters</div>
      </div>
    );
  }

  const characters = data?.characters?.results || [];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
          Rick and Morty Characters
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>

        {characters.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              No characters found
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
