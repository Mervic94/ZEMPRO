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

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof PublicSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof PublicSchema["CompositeTypes"]
    ? PublicSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never
