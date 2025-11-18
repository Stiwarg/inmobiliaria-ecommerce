export interface IAgency {
  id: number;
  name: string;
  phone?: string;
  address?: string;
  email?: string;
}

export interface IAgenciesRepository {
  getAllAgencies(): Promise<IAgency[]>;
}
