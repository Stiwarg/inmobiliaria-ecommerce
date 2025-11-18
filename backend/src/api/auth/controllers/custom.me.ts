import { factories } from "@strapi/strapi";

export default factories.createCoreController("plugin::users-permissions.user", ({ strapi }) => ({
  async me(ctx) {
    try {
      // Obtener el token del header Authorization: Bearer <jwt>
      const authHeader = ctx.request.header.authorization;

      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return ctx.unauthorized("No se proporcionó token");
      }

      const token = authHeader.split(" ")[1];

      // Decodificar el token usando el servicio de JWT de Strapi
      const decoded = await strapi.plugins["users-permissions"].services.jwt.verify(token);

      if (!decoded?.id) {
        return ctx.unauthorized("Token inválido o sin ID");
      }

      // Buscar el usuario directamente en la tabla correcta
      const user = await strapi.db.query("plugin::users-permissions.user").findOne({
        where: { id: decoded.id },
        populate: ["image_strapi", "agency", "business_role"],
      });

      if (!user) {
        return ctx.notFound("Usuario no encontrado");
      }

      ctx.body = user;
    } catch (error) {
      console.error("❌ Error en /auth/custom-me:", error);
      return ctx.internalServerError("Error al obtener el usuario");
    }
  },
}));
