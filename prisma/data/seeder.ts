abstract class Seeder {
    protected count: number; // Number of objects to create
    protected _data: any = []; // Seed data
  
    constructor(count: number) {
      this.count = count;
    }
  
    protected abstract createData(): void; // function to generate the data
  
    get data(): [] {
      return this._data;
    }
  }
  
  export default Seeder;