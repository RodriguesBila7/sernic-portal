-- Mirror local do seed aplicado no Supabase (qpaditlrcewlldhwyazp)

INSERT INTO public.provincias (nome, codigo, ordem) VALUES
  ('Cabo Delgado', 'CD', 1),
  ('Gaza', 'GZ', 2),
  ('Inhambane', 'IN', 3),
  ('Manica', 'MN', 4),
  ('Maputo Cidade', 'MC', 5),
  ('Maputo Província', 'MP', 6),
  ('Nampula', 'NP', 7),
  ('Niassa', 'NS', 8),
  ('Sofala', 'SF', 9),
  ('Tete', 'TT', 10),
  ('Zambézia', 'ZB', 11)
ON CONFLICT (codigo) DO NOTHING;

INSERT INTO public.direccoes (provincia_id, nome, endereco, telefone, email)
SELECT
  p.id,
  p.nome,
  CASE WHEN p.codigo = 'MC' THEN 'Rua John Issa, Maputo' ELSE 'Endereço e telefone a confirmar.' END,
  CASE WHEN p.codigo = 'MC' THEN '21421824' ELSE NULL END,
  CASE WHEN p.codigo = 'MC' THEN 'denuncias@sernic.gov.mz' ELSE NULL END
FROM public.provincias p
ON CONFLICT (provincia_id) DO NOTHING;

INSERT INTO public.procurados (codigo_ficha, nome, crime, descricao, provincia_id, foto_url, selo, status, publicado)
SELECT v.codigo_ficha, v.nome, v.crime, v.descricao, p.id, NULL, 'Exemplo', 'exemplo', true
FROM (VALUES
  ('EX-001', 'Suspeito A', 'Burla', 'Ficha fictícia de demonstração.', 'MC'),
  ('EX-002', 'Suspeito B', 'Furto de viatura', 'Ficha fictícia de demonstração.', 'SF'),
  ('EX-003', 'Suspeito C', 'Falsificação de documentos', 'Ficha fictícia de demonstração.', 'NP')
) AS v(codigo_ficha, nome, crime, descricao, cod_prov)
JOIN public.provincias p ON p.codigo = v.cod_prov
ON CONFLICT (codigo_ficha) DO NOTHING;

INSERT INTO public.pistas_investigacao (numero, titulo, descricao, pos_left, pos_top, ativo) VALUES
  (1, 'Local do crime', 'O ponto de partida: o local é isolado, observado e registado antes de se mexer em qualquer objecto.', 12, 62, true),
  (2, 'Recolha de provas', 'Vestígios físicos e digitais são recolhidos, identificados e preservados para manter a sua integridade.', 30, 25, true),
  (3, 'Testemunhas', 'Os depoimentos ajudam a reconstruir a sequência dos factos e a confrontar versões.', 46, 70, true),
  (4, 'Perícia forense', 'O laboratório analisa impressões digitais, ADN, balística e outros vestígios.', 62, 30, true),
  (5, 'Interrogatório', 'O suspeito é ouvido com respeito pela lei, pela dignidade humana e pelos seus direitos.', 76, 66, true),
  (6, 'Ética e justiça', 'Legalidade, isenção e objectividade guiam o processo. Toda a pessoa se presume inocente até condenação.', 86, 22, true)
ON CONFLICT (numero) DO NOTHING;

INSERT INTO public.noticias (slug, titulo, resumo, conteudo, categoria, publicado, publicado_em) VALUES
  ('titulo-da-noticia', 'Título da notícia', 'Espaço para texto, data e fotografia aprovados.', NULL, 'noticia', true, now()),
  ('galeria-oficial', 'Galeria', 'Espaço para imagens oficiais.', NULL, 'galeria', true, now() - interval '1 minute')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.legislacao (titulo, descricao, categoria, pdf_url, ordem, publicado) VALUES
  ('Lei orgânica e regulamentos', 'Documentos a carregar em PDF.', 'organica', NULL, 1, true),
  ('Regime jurídico contra o branqueamento de capitais e o financiamento ao terrorismo', 'Documentos a carregar em PDF.', 'bcft', NULL, 2, true);
