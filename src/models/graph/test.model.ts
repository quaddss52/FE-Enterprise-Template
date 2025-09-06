export interface TestCharacterResponse {
  characters: {
    info: basicInfo;
    results: ICharacter[];
  };
}

export interface basicInfo {
  count: number;
  pages: number;
  next: number;
  prev: number;
}
export interface ICharacter {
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
  episode: IEpisode[];
  created: string;
}
export interface IEpisode {
  episode: string;
  id: string;
  name: string;
}
