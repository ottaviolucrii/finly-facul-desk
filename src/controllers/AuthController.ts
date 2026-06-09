import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { AuthRepository } from "../repositories/AuthRepository.js";

export class AuthController {
  private authRepository: AuthRepository;

  constructor() {
    this.authRepository = new AuthRepository();
  }

  /**
   * Registra um novo usuário e um perfil vinculado
   */
  public async register(request: FastifyRequest, reply: FastifyReply) {
    const body = request.body as any;

    try {
      // 1. Verifica se o e-mail já está cadastrado
      const existingUser = await this.authRepository.findByEmail(body.email);

      if (existingUser) {
        return reply.status(400).send({
          message: "Este e-mail já está em uso.",
        });
      }

      // 2. Cria a conta (User + Profile) via transação no repositório
      const { profile } = await this.authRepository.createAccount(body);

      return reply.status(201).send({
        message: "Conta criada com sucesso!",
        profile_id: profile.id,
      });
    } catch (error) {
      console.error("Erro no registro:", error);
      return reply.status(500).send({
        message: "Erro interno ao criar conta.",
      });
    }
  }

  /**
   * Autentica o usuário e gera o Token JWT
   */
  public async login(
    app: FastifyInstance,
    request: FastifyRequest,
    reply: FastifyReply,
  ) {
    const { email, password } = request.body as any;

    try {
      // Busca o usuário incluindo a relação com perfis
      const user = await this.authRepository.findByEmail(email);

      if (!user || password !== user.encrypted_password) {
        return reply.status(401).send({
          message: "E-mail ou senha incorretos.",
        });
      }

      const profile = user.profiles;

      if (!profile || !profile.id) {
        return reply.status(404).send({
          message: "Perfil não encontrado para este usuário.",
        });
      }

      const profileId = profile.id;

      const token = app.jwt.sign(
        { email: user.email },
        {
          sub: profileId,
          expiresIn: "7d",
        },
      );

      // 3. Resposta de sucesso
      return reply.send({
        token,
        profile: {
          id: profile.id,
          full_name: profile.full_name, // Pegando direto do objeto profile
        },
      });
    } catch (error) {
      console.error("Erro no login:", error);
      return reply.status(500).send({
        message: "Erro interno ao realizar login.",
      });
    }
  }
}
