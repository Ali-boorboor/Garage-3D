import type { CarConfig, Cars } from "@/types";

const CarConfigs: Record<Cars, CarConfig> = {
  Mclaren: {
    model: "/models/cars/Mclaren.glb",
    carPartMeshes: {
      details: ["Object_8", "Object_54"],
      body: ["Object_10"],
      lights: ["Object_41"],
      tires: ["Object_55", "Object_56"],
      windows: ["Object_57", "Object_59"],
      brakeCups: ["Object_20"],
      plate: ["Object_46", "Object_47"],
    },
    modelPosition: [0, 0.05, 0],
  },

  Porsche: {
    model: "/models/cars/Porsche.glb",
    carPartMeshes: {
      details: ["Cylinder000_3", "Cylinder001_3", "boot010_0"],
      body: [
        "boot001_0",
        " boot002_0",
        " boot005_0",
        "boot008_0",
        "boot011_0",
        "boot011_0_1",
      ],
      lights: ["bumper_front007_0"],
      tires: ["Cylinder001_2", "Cylinder000_2"],
      windows: ["boot004_0", "windshield_0", "window_rear_0"],
      brakeCups: ["Cylinder001_0", "Cylinder000_0"],
      plate: ["Plane005_0", "Plane006_0"],
    },
    modelPosition: [0, 0.366, 0],
  },

  Jiotto: {
    model: "/models/cars/Jiotto.glb",
    carPartMeshes: {
      details: ["Object_10", "Object_48"],
      body: ["Object_5"],
      lights: ["Object_25"],
      tires: ["Object_47", "Object_56", "Object_57", "Object_58"],
      windows: ["Object_60", "Object_61"],
      plate: ["Object_41"],
    },
    modelPosition: [0, 0.05, 0],
  },
};

export default CarConfigs;
