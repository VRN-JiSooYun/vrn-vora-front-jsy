import { $ } from "bun";

/**
 * Usage: maxit -input inputfile -output outputfile -o num [ -log logfile ]
 *   [-o  1: Translate PDB format file to CIF format file]
 *   [-o  2: Translate CIF format file to PDB format file]
 *   [-o  8: Translate CIF format file to mmCIF format file]
 */
export const Maxit = {
  cif2pdb: async (cif: File): Promise<File> => {
    const uuid = crypto.randomUUID();

    const tmpInputFileName = "maxit_input_" + uuid + ".cif";
    const tmpInputFileRoute = "/tmp/" + tmpInputFileName;

    const tmpOutputFileName = "maxit_output_" + uuid + ".pdb";
    const tmpOutputFileRoute = "/tmp/" + tmpOutputFileName;

    const tmpLogFileName = "maxit_log_" + uuid + ".log";
    const tmpLogFileRoute = "/tmp/" + tmpLogFileName;

    try {
      await Bun.write(tmpInputFileRoute, cif);
      await $`maxit -input ${tmpInputFileRoute} -output ${tmpOutputFileRoute} -o 2 -log ${tmpLogFileRoute}`;

      const output = await Bun.file(tmpOutputFileRoute).arrayBuffer();

      return new File([output], "output.pdb", {
        type: "chemical/x-pdb",
      });
    } finally {
      await Promise.all(
        [tmpInputFileRoute, tmpOutputFileRoute, tmpLogFileRoute].map(
          (path: string) =>
            Bun.file(path)
              .delete()
              .catch((e) => {
                console.error(`Failed to delete tmp file (${path}):`, e);
              }),
        ),
      );
    }
  },
} as const;
