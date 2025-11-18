export interface IBusinessRole {
  id: number;
  name: string;
}

export interface IBusinessRoleFilter {
  name?: string;
}

export interface IBusinessRoleRepository {
  getAllRoles(): Promise<IBusinessRole[]>;
  //getRoleByFilter( filter: IBussinesRoleFilter ): Promise< IBussinesRole | null >;
  getRoleClientAndAgent(): Promise<IBusinessRole[]>;
}
