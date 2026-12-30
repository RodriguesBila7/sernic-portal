export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '17.2';
  };
  public: {
    Tables: {
      denuncias: {
        Row: {
          contacto_opcional: string | null;
          created_at: string;
          descricao: string;
          estado: string;
          id: number;
          protocolo: string;
          provincia_id: number;
        };
        Insert: {
          contacto_opcional?: string | null;
          created_at?: string;
          descricao: string;
          estado?: string;
          id?: never;
          protocolo: string;
          provincia_id: number;
        };
        Update: {
          contacto_opcional?: string | null;
          created_at?: string;
          descricao?: string;
          estado?: string;
          id?: never;
          protocolo?: string;
          provincia_id?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'denuncias_provincia_id_fkey';
            columns: ['provincia_id'];
            isOneToOne: false;
            referencedRelation: 'provincias';
            referencedColumns: ['id'];
          },
        ];
      };
      direccoes: {
        Row: {
          ativo: boolean;
          created_at: string;
          email: string | null;
          endereco: string;
          horario: string | null;
          id: number;
          nome: string;
          notas: string | null;
          provincia_id: number;
          telefone: string | null;
          updated_at: string;
        };
        Insert: {
          ativo?: boolean;
          created_at?: string;
          email?: string | null;
          endereco?: string;
          horario?: string | null;
          id?: never;
          nome: string;
          notas?: string | null;
          provincia_id: number;
          telefone?: string | null;
          updated_at?: string;
        };
        Update: {
          ativo?: boolean;
          created_at?: string;
          email?: string | null;
          endereco?: string;
          horario?: string | null;
          id?: never;
          nome?: string;
          notas?: string | null;
          provincia_id?: number;
          telefone?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'direccoes_provincia_id_fkey';
            columns: ['provincia_id'];
            isOneToOne: true;
            referencedRelation: 'provincias';
            referencedColumns: ['id'];
          },
        ];
      };
      legislacao: {
        Row: {
          ano: number | null;
          categoria: string;
          created_at: string;
          descricao: string;
          id: number;
          numero_diploma: string | null;
          ordem: number;
          pdf_url: string | null;
          publicado: boolean;
          titulo: string;
          updated_at: string;
        };
        Insert: {
          ano?: number | null;
          categoria?: string;
          created_at?: string;
          descricao: string;
          id?: never;
          numero_diploma?: string | null;
          ordem?: number;
          pdf_url?: string | null;
          publicado?: boolean;
          titulo: string;
          updated_at?: string;
        };
        Update: {
          ano?: number | null;
          categoria?: string;
          created_at?: string;
          descricao?: string;
          id?: never;
          numero_diploma?: string | null;
          ordem?: number;
          pdf_url?: string | null;
          publicado?: boolean;
          titulo?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      mensagens_contacto: {
        Row: {
          created_at: string;
          email: string;
          estado: string;
          id: number;
          mensagem: string;
          nome: string;
          protocolo: string;
        };
        Insert: {
          created_at?: string;
          email: string;
          estado?: string;
          id?: never;
          mensagem: string;
          nome: string;
          protocolo: string;
        };
        Update: {
          created_at?: string;
          email?: string;
          estado?: string;
          id?: never;
          mensagem?: string;
          nome?: string;
          protocolo?: string;
        };
        Relationships: [];
      };
      noticias: {
        Row: {
          categoria: string;
          conteudo: string | null;
          created_at: string;
          id: number;
          imagem_url: string | null;
          publicado: boolean;
          publicado_em: string;
          resumo: string;
          slug: string;
          titulo: string;
          updated_at: string;
        };
        Insert: {
          categoria?: string;
          conteudo?: string | null;
          created_at?: string;
          id?: never;
          imagem_url?: string | null;
          publicado?: boolean;
          publicado_em?: string;
          resumo: string;
          slug: string;
          titulo: string;
          updated_at?: string;
        };
        Update: {
          categoria?: string;
          conteudo?: string | null;
          created_at?: string;
          id?: never;
          imagem_url?: string | null;
          publicado?: boolean;
          publicado_em?: string;
          resumo?: string;
          slug?: string;
          titulo?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      pistas_investigacao: {
        Row: {
          ativo: boolean;
          descricao: string;
          id: number;
          numero: number;
          pos_left: number;
          pos_top: number;
          titulo: string;
        };
        Insert: {
          ativo?: boolean;
          descricao: string;
          id?: never;
          numero: number;
          pos_left: number;
          pos_top: number;
          titulo: string;
        };
        Update: {
          ativo?: boolean;
          descricao?: string;
          id?: never;
          numero?: number;
          pos_left?: number;
          pos_top?: number;
          titulo?: string;
        };
        Relationships: [];
      };
      procurados: {
        Row: {
          codigo_ficha: string;
          created_at: string;
          crime: string;
          descricao: string | null;
          foto_url: string | null;
          id: number;
          nome: string;
          provincia_id: number;
          publicado: boolean;
          selo: string;
          status: string;
          updated_at: string;
        };
        Insert: {
          codigo_ficha: string;
          created_at?: string;
          crime: string;
          descricao?: string | null;
          foto_url?: string | null;
          id?: never;
          nome: string;
          provincia_id: number;
          publicado?: boolean;
          selo?: string;
          status?: string;
          updated_at?: string;
        };
        Update: {
          codigo_ficha?: string;
          created_at?: string;
          crime?: string;
          descricao?: string | null;
          foto_url?: string | null;
          id?: never;
          nome?: string;
          provincia_id?: number;
          publicado?: boolean;
          selo?: string;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'procurados_provincia_id_fkey';
            columns: ['provincia_id'];
            isOneToOne: false;
            referencedRelation: 'provincias';
            referencedColumns: ['id'];
          },
        ];
      };
      provincias: {
        Row: {
          codigo: string;
          id: number;
          nome: string;
          ordem: number;
        };
        Insert: {
          codigo: string;
          id?: never;
          nome: string;
          ordem: number;
        };
        Update: {
          codigo?: string;
          id?: never;
          nome?: string;
          ordem?: number;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      criar_denuncia: {
        Args: {
          p_contacto_opcional?: string;
          p_descricao: string;
          p_provincia_id: number;
        };
        Returns: {
          criado_em: string;
          protocolo: string;
        }[];
      };
      enviar_mensagem_contacto: {
        Args: { p_email: string; p_mensagem: string; p_nome: string };
        Returns: {
          criado_em: string;
          protocolo: string;
        }[];
      };
      gerar_protocolo: { Args: { p_prefixo: string }; Returns: string };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export type Provincia = Database['public']['Tables']['provincias']['Row'];
export type Direccao = Database['public']['Tables']['direccoes']['Row'];
export type Procurado = Database['public']['Tables']['procurados']['Row'] & {
  provincia_nome?: string;
};
export type PistaInvestigacao = Database['public']['Tables']['pistas_investigacao']['Row'];
export type Noticia = Database['public']['Tables']['noticias']['Row'];
export type Legislacao = Database['public']['Tables']['legislacao']['Row'];
