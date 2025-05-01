export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      deliveries: {
        Row: {
          client_name: string
          created_at: string | null
          delivery_address: string
          id: string
          item_description: string | null
          pickup_address: string
          price: number
          status: string
        }
        Insert: {
          client_name: string
          created_at?: string | null
          delivery_address: string
          id?: string
          item_description?: string | null
          pickup_address: string
          price?: number
          status?: string
        }
        Update: {
          client_name?: string
          created_at?: string | null
          delivery_address?: string
          id?: string
          item_description?: string | null
          pickup_address?: string
          price?: number
          status?: string
        }
        Relationships: []
      }
      drivers: {
        Row: {
          created_at: string | null
          full_name: string
          id: string
          phone: string
          rating: number | null
          station_id: string
          status: Database["public"]["Enums"]["driver_status"] | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          full_name: string
          id?: string
          phone: string
          rating?: number | null
          station_id: string
          status?: Database["public"]["Enums"]["driver_status"] | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          full_name?: string
          id?: string
          phone?: string
          rating?: number | null
          station_id?: string
          status?: Database["public"]["Enums"]["driver_status"] | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "drivers_station_id_fkey"
            columns: ["station_id"]
            isOneToOne: false
            referencedRelation: "stations"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number | null
          created_at: string | null
          id: string
          payment_method: string | null
          ride_id: string | null
          status: string | null
          user_id: string | null
        }
        Insert: {
          amount?: number | null
          created_at?: string | null
          id?: string
          payment_method?: string | null
          ride_id?: string | null
          status?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: number | null
          created_at?: string | null
          id?: string
          payment_method?: string | null
          ride_id?: string | null
          status?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_ride_id_fkey"
            columns: ["ride_id"]
            isOneToOne: false
            referencedRelation: "ride_history"
            referencedColumns: ["id"]
          },
        ]
      }
      peak_hours: {
        Row: {
          created_at: string | null
          day_of_week: number
          end_time: string
          id: string
          multiplier: number
          start_time: string
        }
        Insert: {
          created_at?: string | null
          day_of_week: number
          end_time: string
          id?: string
          multiplier?: number
          start_time: string
        }
        Update: {
          created_at?: string | null
          day_of_week?: number
          end_time?: string
          id?: string
          multiplier?: number
          start_time?: string
        }
        Relationships: []
      }
      pricing_zones: {
        Row: {
          base_price: number
          created_at: string | null
          id: string
          name: string
          price_per_km: number
        }
        Insert: {
          base_price?: number
          created_at?: string | null
          id?: string
          name: string
          price_per_km?: number
        }
        Update: {
          base_price?: number
          created_at?: string | null
          id?: string
          name?: string
          price_per_km?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string | null
          full_name: string | null
          id: string
          phone: string | null
        }
        Insert: {
          created_at?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
        }
        Update: {
          created_at?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
        }
        Relationships: []
      }
      ride_history: {
        Row: {
          created_at: string | null
          distance: number | null
          driver_id: string | null
          dropoff_location: string
          end_time: string | null
          id: string
          pickup_location: string
          price: number | null
          rating: number | null
          start_time: string | null
          status: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          distance?: number | null
          driver_id?: string | null
          dropoff_location: string
          end_time?: string | null
          id?: string
          pickup_location: string
          price?: number | null
          rating?: number | null
          start_time?: string | null
          status?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          distance?: number | null
          driver_id?: string | null
          dropoff_location?: string
          end_time?: string | null
          id?: string
          pickup_location?: string
          price?: number | null
          rating?: number | null
          start_time?: string | null
          status?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ride_history_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduled_rides: {
        Row: {
          created_at: string | null
          driver_id: string
          dropoff_location: string
          estimated_price: number | null
          id: string
          pickup_location: string
          scheduled_time: string
          status: Database["public"]["Enums"]["ride_status"] | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          driver_id: string
          dropoff_location: string
          estimated_price?: number | null
          id?: string
          pickup_location: string
          scheduled_time: string
          status?: Database["public"]["Enums"]["ride_status"] | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          driver_id?: string
          dropoff_location?: string
          estimated_price?: number | null
          id?: string
          pickup_location?: string
          scheduled_time?: string
          status?: Database["public"]["Enums"]["ride_status"] | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduled_rides_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
        ]
      }
      shop_items: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          name: string
          price: number
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          name: string
          price?: number
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          name?: string
          price?: number
        }
        Relationships: []
      }
      stations: {
        Row: {
          coordinates: unknown
          created_at: string | null
          id: string
          location: string
          name: string
          zone_id: string | null
        }
        Insert: {
          coordinates: unknown
          created_at?: string | null
          id?: string
          location: string
          name: string
          zone_id?: string | null
        }
        Update: {
          coordinates?: unknown
          created_at?: string | null
          id?: string
          location?: string
          name?: string
          zone_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stations_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "pricing_zones"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicles: {
        Row: {
          color: string | null
          created_at: string | null
          driver_id: string | null
          id: string
          license_plate: string
          model: string
          year: number | null
        }
        Insert: {
          color?: string | null
          created_at?: string | null
          driver_id?: string | null
          id?: string
          license_plate: string
          model: string
          year?: number | null
        }
        Update: {
          color?: string | null
          created_at?: string | null
          driver_id?: string | null
          id?: string
          license_plate?: string
          model?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vehicles_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      driver_status: "available" | "busy" | "offline"
      ride_status: "pending" | "confirmed" | "completed" | "cancelled"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      driver_status: ["available", "busy", "offline"],
      ride_status: ["pending", "confirmed", "completed", "cancelled"],
    },
  },
} as const
