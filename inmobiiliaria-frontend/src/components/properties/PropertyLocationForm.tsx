import { DetailProperty } from "../ui/DetailProperty";
export const PropertyLocationForm = () => {
  return (
    <section className="bg-white rounded-lg shadow-sm border border-surface-light p-6">
      <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] mb-6">
        Ubicación
      </h2>
      <div className="flex flex-col gap-6">
        <DetailProperty
          id=""
          label="Dirección"
          placeholder="Introduce la dirección completa"
          type="text"
        />
        <div className="w-full h-80 bg-gray-200 rounded-lg overflow-hidden">
          <img
            className="object-cover w-full h-full"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBksxn3k09qwNq7g6Ulpf-t4_qYOqz0R0nXDLYFeKibjDtRDqs2zPt_90vYYtG7rY0xmYegOww0lP5-R8Ci-ckiCVsCanMi1gTHgY2a9RS3vbxeQlGoY20h_XXFD5tVkCVF4uJRnZyaZX-loHhs2WlgEpN7hPL-6iq1LRgwoaM1cwUSlNmTCM8eKj0Ep2EYg3Gshbe85js--cDM5-h2ERSaSbCD0wAiTv_9gJFnrzH3cODaV2r3RvWUZgCoqvjnc1s1mleKJ71VOycl"
            alt="Map location"
          />
        </div>
      </div>
    </section>
  );
};
