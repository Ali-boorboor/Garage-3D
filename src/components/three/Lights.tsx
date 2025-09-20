const Lights = () => {
  return (
    <>
      <ambientLight intensity={2} />

      <pointLight position={[-2, 2.5, 1]} intensity={6} />
      <pointLight position={[-2, 2.5, -1]} intensity={6} />

      <pointLight position={[2, 2.5, 1]} intensity={6} />
      <pointLight position={[2, 2.5, -1]} intensity={6} />

      <pointLight position={[0, 1, 1]} intensity={2} />
      <pointLight position={[0, 1, -1]} intensity={2} />

      <pointLight position={[1, 1, 0]} intensity={2} />
      <pointLight position={[-1, 1, 0]} intensity={2} />
    </>
  );
};

export default Lights;
