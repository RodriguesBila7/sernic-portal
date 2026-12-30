-- Mirror local da migration aplicada no Supabase (qpaditlrcewlldhwyazp)
-- Schema inicial do Portal SERNIC (PostgreSQL / Supabase)

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TABLE public.provincias (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome text NOT NULL UNIQUE CHECK (char_length(trim(nome)) >= 2),
  codigo text NOT NULL UNIQUE CHECK (char_length(trim(codigo)) BETWEEN 2 AND 4),
  ordem smallint NOT NULL UNIQUE CHECK (ordem > 0)
);

CREATE TABLE public.direccoes (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  provincia_id bigint NOT NULL UNIQUE REFERENCES public.provincias(id) ON DELETE RESTRICT,
  nome text NOT NULL,
  endereco text NOT NULL DEFAULT 'Endereço a confirmar.',
  telefone text,
  email text,
  horario text DEFAULT 'Segunda a Sexta, 07h30–15h30',
  notas text,
  ativo boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_direccoes_updated_at
  BEFORE UPDATE ON public.direccoes
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.procurados (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  codigo_ficha text NOT NULL UNIQUE,
  nome text NOT NULL CHECK (char_length(trim(nome)) >= 2),
  crime text NOT NULL CHECK (char_length(trim(crime)) >= 2),
  descricao text,
  provincia_id bigint NOT NULL REFERENCES public.provincias(id) ON DELETE RESTRICT,
  foto_url text,
  selo text NOT NULL DEFAULT 'Exemplo',
  status text NOT NULL DEFAULT 'exemplo'
    CHECK (status IN ('exemplo', 'procurado', 'detido', 'arquivado')),
  publicado boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_procurados_provincia_id ON public.procurados(provincia_id);
CREATE INDEX idx_procurados_publicado_status ON public.procurados(publicado, status, created_at DESC);

CREATE TRIGGER trg_procurados_updated_at
  BEFORE UPDATE ON public.procurados
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.pistas_investigacao (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  numero smallint NOT NULL UNIQUE CHECK (numero BETWEEN 1 AND 20),
  titulo text NOT NULL,
  descricao text NOT NULL,
  pos_left numeric(5,2) NOT NULL CHECK (pos_left BETWEEN 0 AND 100),
  pos_top numeric(5,2) NOT NULL CHECK (pos_top BETWEEN 0 AND 100),
  ativo boolean NOT NULL DEFAULT true
);

CREATE TABLE public.noticias (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  titulo text NOT NULL CHECK (char_length(trim(titulo)) >= 2),
  resumo text NOT NULL,
  conteudo text,
  imagem_url text,
  categoria text NOT NULL DEFAULT 'noticia' CHECK (categoria IN ('noticia', 'galeria', 'comunicado')),
  publicado boolean NOT NULL DEFAULT true,
  publicado_em timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_noticias_publicado_data ON public.noticias(publicado, publicado_em DESC);

CREATE TRIGGER trg_noticias_updated_at
  BEFORE UPDATE ON public.noticias
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.legislacao (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  titulo text NOT NULL CHECK (char_length(trim(titulo)) >= 2),
  descricao text NOT NULL,
  categoria text NOT NULL DEFAULT 'geral',
  numero_diploma text,
  ano smallint CHECK (ano IS NULL OR ano BETWEEN 1975 AND 2100),
  pdf_url text,
  ordem smallint NOT NULL DEFAULT 1,
  publicado boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_legislacao_publicado_ordem ON public.legislacao(publicado, ordem ASC);

CREATE TRIGGER trg_legislacao_updated_at
  BEFORE UPDATE ON public.legislacao
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.denuncias (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  protocolo text NOT NULL UNIQUE,
  provincia_id bigint NOT NULL REFERENCES public.provincias(id) ON DELETE RESTRICT,
  descricao text NOT NULL CHECK (char_length(trim(descricao)) BETWEEN 10 AND 5000),
  contacto_opcional text CHECK (contacto_opcional IS NULL OR char_length(contacto_opcional) <= 200),
  estado text NOT NULL DEFAULT 'recebida'
    CHECK (estado IN ('recebida', 'em_analise', 'encaminhada', 'arquivada')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_denuncias_provincia_id ON public.denuncias(provincia_id);
CREATE INDEX idx_denuncias_estado_created ON public.denuncias(estado, created_at DESC);

CREATE TABLE public.mensagens_contacto (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  protocolo text NOT NULL UNIQUE,
  nome text NOT NULL CHECK (char_length(trim(nome)) BETWEEN 2 AND 160),
  email text NOT NULL CHECK (char_length(trim(email)) BETWEEN 5 AND 200 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  mensagem text NOT NULL CHECK (char_length(trim(mensagem)) BETWEEN 5 AND 5000),
  estado text NOT NULL DEFAULT 'recebida'
    CHECK (estado IN ('recebida', 'lida', 'respondida')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_mensagens_contacto_estado_created ON public.mensagens_contacto(estado, created_at DESC);

ALTER TABLE public.provincias ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.direccoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.procurados ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pistas_investigacao ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.noticias ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.legislacao ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.denuncias ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mensagens_contacto ENABLE ROW LEVEL SECURITY;

CREATE POLICY "provincias_leitura_publica" ON public.provincias FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "direccoes_leitura_publica" ON public.direccoes FOR SELECT TO anon, authenticated USING (ativo = true);
CREATE POLICY "procurados_leitura_publica" ON public.procurados FOR SELECT TO anon, authenticated USING (publicado = true);
CREATE POLICY "pistas_leitura_publica" ON public.pistas_investigacao FOR SELECT TO anon, authenticated USING (ativo = true);
CREATE POLICY "noticias_leitura_publica" ON public.noticias FOR SELECT TO anon, authenticated USING (publicado = true);
CREATE POLICY "legislacao_leitura_publica" ON public.legislacao FOR SELECT TO anon, authenticated USING (publicado = true);

CREATE OR REPLACE FUNCTION public.gerar_protocolo(p_prefixo text)
RETURNS text
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_ano text := to_char(now() AT TIME ZONE 'UTC', 'YYYY');
  v_hex text := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));
BEGIN
  RETURN p_prefixo || '-' || v_ano || '-' || v_hex;
END;
$$;

CREATE OR REPLACE FUNCTION public.criar_denuncia(
  p_provincia_id bigint,
  p_descricao text,
  p_contacto_opcional text DEFAULT NULL
)
RETURNS TABLE(protocolo text, criado_em timestamptz)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_desc text := trim(coalesce(p_descricao, ''));
  v_contacto text := nullif(trim(coalesce(p_contacto_opcional, '')), '');
  v_protocolo text;
  v_created timestamptz;
BEGIN
  IF p_provincia_id IS NULL OR NOT EXISTS (SELECT 1 FROM public.provincias WHERE id = p_provincia_id) THEN
    RAISE EXCEPTION 'Província inválida.' USING ERRCODE = '22023';
  END IF;
  IF char_length(v_desc) < 10 THEN
    RAISE EXCEPTION 'A descrição deve ter pelo menos 10 caracteres.' USING ERRCODE = '22023';
  END IF;
  IF char_length(v_desc) > 5000 THEN
    RAISE EXCEPTION 'A descrição excede o limite de 5000 caracteres.' USING ERRCODE = '22023';
  END IF;
  IF v_contacto IS NOT NULL AND char_length(v_contacto) > 200 THEN
    RAISE EXCEPTION 'O contacto excede o limite de 200 caracteres.' USING ERRCODE = '22023';
  END IF;

  v_protocolo := public.gerar_protocolo('DEN');

  INSERT INTO public.denuncias (protocolo, provincia_id, descricao, contacto_opcional)
  VALUES (v_protocolo, p_provincia_id, v_desc, v_contacto)
  RETURNING denuncias.protocolo, denuncias.created_at INTO v_protocolo, v_created;

  RETURN QUERY SELECT v_protocolo, v_created;
END;
$$;

CREATE OR REPLACE FUNCTION public.enviar_mensagem_contacto(
  p_nome text,
  p_email text,
  p_mensagem text
)
RETURNS TABLE(protocolo text, criado_em timestamptz)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
  v_nome text := trim(coalesce(p_nome, ''));
  v_email text := lower(trim(coalesce(p_email, '')));
  v_mensagem text := trim(coalesce(p_mensagem, ''));
  v_protocolo text;
  v_created timestamptz;
BEGIN
  IF char_length(v_nome) < 2 OR char_length(v_nome) > 160 THEN
    RAISE EXCEPTION 'Informe um nome válido (2 a 160 caracteres).' USING ERRCODE = '22023';
  END IF;
  IF char_length(v_email) < 5 OR char_length(v_email) > 200 OR v_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' THEN
    RAISE EXCEPTION 'Informe um endereço de email válido.' USING ERRCODE = '22023';
  END IF;
  IF char_length(v_mensagem) < 5 OR char_length(v_mensagem) > 5000 THEN
    RAISE EXCEPTION 'A mensagem deve ter entre 5 e 5000 caracteres.' USING ERRCODE = '22023';
  END IF;

  v_protocolo := public.gerar_protocolo('MSG');

  INSERT INTO public.mensagens_contacto (protocolo, nome, email, mensagem)
  VALUES (v_protocolo, v_nome, v_email, v_mensagem)
  RETURNING mensagens_contacto.protocolo, mensagens_contacto.created_at INTO v_protocolo, v_created;

  RETURN QUERY SELECT v_protocolo, v_created;
END;
$$;

REVOKE ALL ON FUNCTION public.gerar_protocolo(text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.criar_denuncia(bigint, text, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.enviar_mensagem_contacto(text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.criar_denuncia(bigint, text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.enviar_mensagem_contacto(text, text, text) TO anon, authenticated;
