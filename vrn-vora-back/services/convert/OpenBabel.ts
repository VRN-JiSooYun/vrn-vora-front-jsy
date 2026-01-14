import { $ } from "bun";

export const OpenBabel = {
  cif2pdb: async (cif: File): Promise<File> => {
    const input = await cif.text();
    const result = await $`echo ${input} | obabel -icif -opdb`.text();
    const file = new File([result], "output.cif", { type: "chemical/x-pdb" });

    return file;
  },
  cif2sdf: async (cif: File): Promise<File> => {
    const input = await cif.text();
    const result = await $`echo ${input} | obabel -icif -osdf -x3`.text();
    const file = new File([result], "output.sdf", {
      type: "chemical/x-mdl-sdfile",
    });

    return file;
  },
} as const;
