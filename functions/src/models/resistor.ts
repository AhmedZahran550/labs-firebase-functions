export interface Resistor {
    id: string;
    name: string;
    value: number;
  }
  
const resistors: Resistor[] = [
    { id: "1k", name: "1k", value: 1000 },
    { id: "5k", name: "5k", value: 5000 },
    { id: "8k", name: "8k", value: 8000 },
    { id: "10k", name: "10k", value: 10000 },
    { id: "15k", name: "15k", value: 15000 },
    { id: "20k", name: "20k", value: 20000 },
  ];

  export {resistors};