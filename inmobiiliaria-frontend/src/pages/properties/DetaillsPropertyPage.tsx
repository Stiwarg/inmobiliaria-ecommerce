import { PropertyGallery } from "../../components/properties/details/PropertyGallery";
import { PropertyInfo } from "../../components/properties/details/PropertyInfo";
import { PropertyActions } from "../../components/properties/details/PropertyActions";
export const DetailsPropertyPage = () => {
  const mockImages = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDPsllcNMoJ6TpuLMgFgI57clXAEzHfX1ks2DU99ZO4yn0kZiq-zao4mtZlt0Nlc1BZaFTsleJuinyu6ZzsC1KjJ6HOA90TwZSwFzWJwV1G0N7tTuxDxP3HhIvGjVv4PaA6l5e9K5xi0u0mPSM20KtbvJffZk5VQlvzaDFGxqAk5y0ezIVJzxjarFJtQgSiyEUTFrHKyxvHl4zO3TRJ9TKuBpBvhOX8PwyHRkXjpeoayy_l1mRWkAagJgGvzN5kCR908Gowyg6zV1z1",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDSbALV6rXUNKTmkl6wXS-mMsJYjPjlEEalctPkNUC_wHldiwR1i_cK9SZK4V0NWNv-uF0ojM8Xqmd9Y9SlI42721ZizXwKFm1OvB4Tw3qDl_Cmkn4xbdCZmxPh1vD0nz52JcBJFoenrbUxQOVxTk17gkNprNjcG9rIe2xYJQBGglIZSMwtXiROOVnbMiNTpeGNXFWycXRQpCrwl3KFMsFPpDDqFFaTzTMF53okcdJPy-ydpies5On36kKospKkGVQiqfh4s7Oq1IZq",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAb3epYLi84CXMmvJ6ggc2Rc9PDkU-k7Jt8spRk-O6_bBdEyjJEojZorWa1zs5FGOIbVZ9kBPA7hoM8xxn1X_-GjvJ_6g_o-QSYDnvY5xA3COP1PQnievIHtrifXQGEGy5BtT5ias4sUXh2kCSlqmX9w1ORpr_suRmTyR4mMuBZVlLfFXt0DZbTktkkpAj2Ha492rhzwSVd3KFWKYfZokMy63YiXIod6ncKWrhqQHtC9csY9Y3JFGmxb3OUCP90Avv9fQGQHxZtBENy",
  ];
  return (
    <main className="container mx-auto px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <PropertyGallery images={mockImages} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <PropertyInfo />
          </div>

          <div className="lg:col-span-1">
            <PropertyActions />
          </div>
        </div>
      </div>
    </main>
  );
};
