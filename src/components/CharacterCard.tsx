import { useAuthStore } from "@/stores/auth";
import Image from "next/image";

interface Character {
  id: string;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: {
    name: string;
    type: string;
    dimension: string;
  };
  location: {
    name: string;
    type: string;
    dimension: string;
  };
  image: string;
  episode: {
    id: string;
    name: string;
    episode: string;
  }[];
  created: string;
}

interface CharacterCardProps {
  character: Character;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  const { setToast } = useAuthStore();
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "alive":
        return "bg-green-500";
      case "dead":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
      onClick={() => {
        setToast({
          title: "click",
          message: "We are backkk",
          status: "success",
        });
      }}
    >
      <div className="relative">
        <Image
          src={character.image}
          alt={character.name}
          width={300}
          height={300}
          className="w-full h-64 object-cover"
        />
        <div className="absolute top-2 right-2">
          <div
            className={`w-3 h-3 rounded-full ${getStatusColor(
              character.status
            )}`}
          ></div>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
          {character.name}
        </h3>

        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${getStatusColor(
                character.status
              )}`}
            ></span>
            <span>
              {character.status} - {character.species}
            </span>
          </div>

          <div>
            <span className="font-medium">Gender: </span>
            <span>{character.gender}</span>
          </div>

          <div>
            <span className="font-medium">Origin: </span>
            <span>{character.origin.name}</span>
          </div>

          <div>
            <span className="font-medium">Location: </span>
            <span>{character.location.name}</span>
          </div>

          <div>
            <span className="font-medium">Episodes: </span>
            <span>{character.episode.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
