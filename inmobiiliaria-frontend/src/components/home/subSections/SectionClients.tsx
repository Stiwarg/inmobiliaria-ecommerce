import { useEffect, useState } from "react";
import { IconClientsSay } from "../../icons/icons";
import { ClientCard, type ClientCardProps } from "../sectionClient/ClientCard";
import type { IHomeClientsSection } from "../../../api/get-client-info";
import { getClientInfo } from "../../../api/get-client-info";

/*const clients: ClientCardProps[] = [
  {
    name: "Sarah Miller",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDpoP1jPm2cQe0gplY-wvTHppAWQJUpr5gJ87sH4H0vEp5RklYmOYAWH5Wqwg5X8X3LCqLSOV5ElQT6G6EpAX-67KM_YS9hPTGd2NcmYXUsYYNApNr08sXe2zmH3awBx3yMllrrY4Fc4cNuoML0fU4piefJ2lSXGDrpiJS9mXwlRwbzs5587JKcOQJk5s8J7sHPJgoqW8dTToO0mmmr5DmE-mCWL80ptUW9-xkXcDswIp44hJUu9fez_o_dSaR5-vrQgOcee-2dM0KD",
    testimonial:
      "I found my dream home through Urban Nest. The process was smooth and the team was incredibly helpful.",
  },
  {
    name: "David Chen",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCWwjnHp5WTbInietwBMEYeFDi-H53rgE0NpvWERF1iJgi8R6SDWBDoaW0TCFCSyov2kOwf4QGrho_fUh8WERqUsHuHGORD4bk07SFP2sahfxYZYYjnuidmzZBfFygDP2gpRU4JxZl-2tQuYbjBUUDqdDyQ_zELX6qHgdpP4p5T-pHCUnuIc1y_EzPSFAJVqi6wpiqI9N4KFGH1MiVMqTmP9u0cGn-hS_sb-wSnNLRME1Wx6U0CfhXlwYR1O7uOE0Z3dDBa5SgWXZna",
    testimonial:
      "Urban Nest helped me find the perfect rental property in a great location. I highly recommend their services.",
  },
  {
    name: "Emily Rodriguez",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDF5DrmGvfQ5x_wSpbqh68yqiIUn9CuY0TN3AMGPsHqa1YRKTb24NuDibJ37YiN88PTT74SMIqwxGKtpEQdI1yJWYgVVNHEXXGlVlWJPuuZig4jPqWrHUw29bRTfLUn7SGSiaVKjahDTlPBERMt1tzXNVyS-TqCfwjV6q2c58cF94wUX4REMGzbOdtyZJmmnIkuCiT5QAV5Wl5NGEEw6O6iYvXLddFIYRug3to1ebM0E4UviZIoMxZNhrggHGVcOjseuQgfGpZI1pTF",
    testimonial:
      "Selling my property with Urban Nest was a breeze. They handled everything professionally and efficiently.",
  },
];*/

export const SectionClients = () => {
  const [clients, setClients] = useState<IHomeClientsSection>({
    titleClient: "",
    descriptionIfThereAreNoClients: "",
    subtitleIfThereAreNoClients: "",
    clientCards: [],
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getClientInfo();
        setClients(data);
      } catch (error) {
        console.error("Error cargando datos:", error);
      }
    }
    fetchData();
  }, []);

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-12">
          {clients.titleClient}
        </h2>
        {clients.clientCards.length === 0 ? (
          <div className="flex flex-col items-center text-center p-8 bg-surface-light rounded-lg">
            <IconClientsSay />
            <h3 className="text-2xl font-bold mb-2">
              {clients.subtitleIfThereAreNoClients}
            </h3>
            <p className="font-body text-muted-light max-w-md mx-auto mb-6">
              {clients.descriptionIfThereAreNoClients}
            </p>
            <button className="flex h-12 items-center justify-center rounded-lg px-6 bg-primary text-white text-base font-bold transition-colors hover:bg-primary/90">
              Dejar un testimonio
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {clients.clientCards.map((client) => (
              <ClientCard key={client.nameClient} {...client} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
