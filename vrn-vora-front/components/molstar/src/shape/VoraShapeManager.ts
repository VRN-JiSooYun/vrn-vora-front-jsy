import { createCage } from 'molstar/lib/mol-geo/primitive/cage'
import type { VoraMolstar } from '../VoraMolstar'
import { LinesBuilder } from 'molstar/lib/mol-geo/geometry/lines/lines-builder'
import { Mat4 } from 'molstar/lib/mol-math/linear-algebra'
import { ParamDefinition as PD } from 'molstar/lib/mol-util/param-definition'
import { Lines } from 'molstar/lib/mol-geo/geometry/lines/lines'
import { Color } from 'molstar/lib/mol-util/color'
import { createRenderObject } from 'molstar/lib/mol-gl/render-object'
import { Representation } from 'molstar/lib/mol-repr/representation'

export class VoraShapeManager {
  readonly vm: VoraMolstar

  constructor(vm: VoraMolstar) {
    this.vm = vm
  }

  createDockingCage(
    center: [x: number, y: number, z: number],
    whd: [width: number, height: number, depth: number],
  ) {
    const cage = createBoxCage(center, whd)
    const linesBuilder = LinesBuilder.create()
    linesBuilder.addCage(Mat4.identity(), cage, 0)
    const lines = linesBuilder.getLines()

    const props = PD.getDefaultValues(Lines.Utils.Params)
    props.sizeFactor = 3

    const color = Color(0xa400a4)

    const sizeValue = 1

    const values = Lines.Utils.createValuesSimple(
      lines,
      props,
      color,
      sizeValue,
    )

    const state = Lines.Utils.createRenderableState(props)
    const renderObject = createRenderObject('lines', values, state, -1)

    const repr = Representation.fromRenderObject(
      'dockingbox-cage',
      renderObject,
    )

    this.vm.plugin.canvas3d!.add(repr)
    repr.createOrUpdate()
    this.vm.plugin.canvas3d?.requestDraw()

    return repr
  }

  remove(repr: Representation.Any | null | undefined) {
    if (repr == null) return
    this.vm.plugin.canvas3d?.remove(repr)
  }
}

function createBoxCage(
  center: [x: number, y: number, z: number],
  whd: [width: number, height: number, depth: number],
) {
  const x = center[0]
  const y = center[1]
  const z = center[2]

  const w = Math.abs(whd[0])
  const h = Math.abs(whd[1])
  const d = Math.abs(whd[2])

  const x1 = x - w / 2
  const y1 = y - h / 2
  const z1 = z - d / 2

  const x2 = x + w / 2
  const y2 = y + h / 2
  const z2 = z + d / 2

  return createCage(
    [
      [x2, y2, z1],
      [x1, y2, z1],
      [x1, y1, z1],
      [x2, y1, z1],
      [x2, y2, z2],
      [x1, y2, z2],
      [x1, y1, z2],
      [x2, y1, z2],
    ].flat(),
    [
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7], // sides
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0], // bottom base
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 4], // top base
    ].flat(),
  )

  //   boxCage = createCage([
  //     0.5, 0.5, -0.5, // bottom
  //     -0.5, 0.5, -0.5,
  //     -0.5, -0.5, -0.5,
  //     0.5, -0.5, -0.5,
  //     0.5, 0.5, 0.5, // top
  //     -0.5, 0.5, 0.5,
  //     -0.5, -0.5, 0.5,
  //     0.5, -0.5, 0.5
  // ], [
  //     0, 4, 1, 5, 2, 6, 3, 7, // sides
  //     0, 1, 1, 2, 2, 3, 3, 0, // bottom base
  //     4, 5, 5, 6, 6, 7, 7, 4 // top base
  // ]);
}

// SPHERE CODE
// {const spheresBuilder = SpheresBuilder.create(3, 1)
// spheresBuilder.add(0, 0, 0, 0)
// spheresBuilder.add(1, 0, 0, 0)
// spheresBuilder.add(0, 1, 0, 0)
// spheresBuilder.add(0, 0, 1, 0)
// spheresBuilder.add(1, 2, 1, 0)
// const spheres = spheresBuilder.getSpheres()

// const props = ParamDefinition.getDefaultValues(Spheres.Utils.Params)
// const values = Spheres.Utils.createValuesSimple(
//   spheres,
//   {
//     sizeFactor: 0.1,
//   },
//   Color(0xff0000),
//   1,
// )
// const state = Spheres.Utils.createRenderableState(props)
// const renderObject = createRenderObject('spheres', values, state, -1)
// console.log(renderObject)
// const repr = Representation.fromRenderObject('spheres', renderObject)
// // return repr

// plugin.canvas3d!.add(repr)}
