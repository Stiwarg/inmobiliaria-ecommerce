import { factories } from "@strapi/strapi";
import bcrypt from "bcryptjs";

export default factories.createCoreController('plugin::users-permissions.user', ({ strapi }) => ({
  async register(ctx) {
    try {
      const { body, files } = ctx.request; // <-- importante

      // Si el request viene como multipart, Strapi mete los campos en ctx.request.body
      const {
        username,
        email,
        password,
        name,
        image_url,
        agency,
        business_role,
      } = body;

      const roleId = 1;

      if (!username || !email || !password) {
        return ctx.badRequest('Missing required fields');
      }

      // Encriptar contraseña
      const hashedPassword = await bcrypt.hash(password, 10);

      // Crear usuario
      const newUser = await strapi.db.query('plugin::users-permissions.user').create({
        data: {
          username,
          email,
          password: hashedPassword,
          name,
          image_url,
          role: roleId,
          agency,
          business_role,
        },
      });

      // ✅ Si hay archivo, lo subimos a la media library de Strapi
      if (files && files.image_strapi) {
        const uploaded = await strapi.plugins['upload'].services.upload.upload({
          data: { refId: newUser.id, ref: 'plugin::users-permissions.user', field: 'image_strapi' },
          files: files.image_strapi,
        });

        if (uploaded?.[0]) {
          await strapi.db.query('plugin::users-permissions.user').update({
            where: { id: newUser.id },
            data: { image_strapi: uploaded[0].id },
          });
        }
      }

      // Generar JWT
      const jwt = strapi.plugins['users-permissions'].services.jwt.issue({
        id: newUser.id,
      });

      return ctx.send({
        user: newUser,
        jwt,
      });

    } catch (error) {
      console.error('❌ Error durante el registro:', error);
      return ctx.internalServerError('Error durante el registro');
    }
  },
}));

