-- Mirror local da migration aplicada no Supabase (qpaditlrcewlldhwyazp)
UPDATE public.legislacao SET ordem = 2 WHERE titulo = 'Lei orgânica e regulamentos';
UPDATE public.legislacao SET ordem = 3 WHERE categoria = 'bcft';

INSERT INTO public.legislacao (titulo, descricao, categoria, numero_diploma, ano, pdf_url, ordem, publicado)
SELECT
  'Lei n.º 5/2025, de 13 de Junho',
  'Atinente à revisão da Lei n.º 2/2017, de 9 de Janeiro, que cria o Serviço Nacional de Investigação Criminal (SERNIC). Publicada no Boletim da República, I Série — Número 112, Suplemento, de Sexta-feira, 13 de Junho de 2025. Aprovada pela Assembleia da República aos 26 de Maio de 2025 e promulgada pelo Presidente da República aos 13 de Junho de 2025 (80 artigos, 9 capítulos).',
  'organica',
  'Lei n.º 5/2025 · BR I Série, N.º 112',
  2025,
  NULL,
  1,
  true
WHERE NOT EXISTS (
  SELECT 1 FROM public.legislacao WHERE numero_diploma = 'Lei n.º 5/2025 · BR I Série, N.º 112'
);
