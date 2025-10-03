import React from 'react'
import { useGLTF } from '@react-three/drei'

export default function Island(props) {
  const { nodes, materials } = useGLTF('/island.glb')
  return (
    <group {...props} dispose={null}>
      <mesh geometry={nodes.polySurface944_tree_body_0.geometry} material={materials.PaletteMaterial001} castShadow receiveShadow />
      <mesh geometry={nodes.polySurface945_tree1_0.geometry} material={materials.PaletteMaterial001} castShadow receiveShadow />
      <mesh geometry={nodes.polySurface946_tree2_0.geometry} material={materials.PaletteMaterial001} castShadow receiveShadow />
      <mesh geometry={nodes.polySurface947_tree1_0.geometry} material={materials.PaletteMaterial001} castShadow receiveShadow />
      <mesh geometry={nodes.polySurface948_tree_body_0.geometry} material={materials.PaletteMaterial001} castShadow receiveShadow />
      <mesh geometry={nodes.polySurface949_tree_body_0.geometry} material={materials.PaletteMaterial001} castShadow receiveShadow />
      <mesh geometry={nodes.pCube11_rocks1_0.geometry} material={materials.PaletteMaterial001} castShadow receiveShadow />
    </group>
  )
}

useGLTF.preload('/island.glb')
