export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      active_rides: {
        Row: {
          completed_at: string | null
          created_at: string | null
          current_driver_location: unknown
          distance_km: number | null
          driver_id: string | null
          dropoff_coordinates: unknown
          dropoff_location: string
          estimated_duration: number | null
          estimated_price: number | null
          final_price: number | null
          id: string
          pickup_coordinates: unknown
          pickup_location: string
          started_at: string | null
          status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string | null
          current_driver_location?: unknown
          distance_km?: number | null
          driver_id?: string | null
          dropoff_coordinates?: unknown
          dropoff_location: string
          estimated_duration?: number | null
          estimated_price?: number | null
          final_price?: number | null
          id?: string
          pickup_coordinates?: unknown
          pickup_location: string
          started_at?: string | null
          status?: string | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string | null
          current_driver_location?: unknown
          distance_km?: number | null
          driver_id?: string | null
          dropoff_coordinates?: unknown
          dropoff_location?: string
          estimated_duration?: number | null
          estimated_price?: number | null
          final_price?: number | null
          id?: string
          pickup_coordinates?: unknown
          pickup_location?: string
          started_at?: string | null
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "active_rides_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
        ]
      }
      cgu_acceptances: {
        Row: {
          accepted_at: string
          id: string
          source: string
          user_id: string
          version: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          id?: string
          source: string
          user_id: string
          version: string
        }
        Update: {
          accepted_at?: string
          id?: string
          source?: string
          user_id?: string
          version?: string
        }
        Relationships: []
      }
      deliveries: {
        Row: {
          client_name: string
          created_at: string | null
          current_driver_location: unknown
          delivery_address: string
          delivery_coordinates: unknown
          distance_km: number | null
          driver_id: string | null
          estimated_duration: number | null
          id: string
          item_description: string | null
          pickup_address: string
          pickup_coordinates: unknown
          price: number
          scheduled_time: string | null
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          client_name: string
          created_at?: string | null
          current_driver_location?: unknown
          delivery_address: string
          delivery_coordinates?: unknown
          distance_km?: number | null
          driver_id?: string | null
          estimated_duration?: number | null
          id?: string
          item_description?: string | null
          pickup_address: string
          pickup_coordinates?: unknown
          price?: number
          scheduled_time?: string | null
          status?: string
          user_id?: string | null
        }
        Update: {
          client_name?: string
          created_at?: string | null
          current_driver_location?: unknown
          delivery_address?: string
          delivery_coordinates?: unknown
          distance_km?: number | null
          driver_id?: string | null
          estimated_duration?: number | null
          id?: string
          item_description?: string | null
          pickup_address?: string
          pickup_coordinates?: unknown
          price?: number
          scheduled_time?: string | null
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "deliveries_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
        ]
      }
      driver_locations: {
        Row: {
          accuracy_meters: number | null
          coordinates: unknown
          driver_id: string
          heading: number | null
          id: string
          speed_kmh: number | null
          timestamp: string | null
        }
        ComputedFields: never
        Insert: {
          accuracy_meters?: number | null
          coordinates: unknown
          driver_id: string
          heading?: number | null
          id?: string
          speed_kmh?: number | null
          timestamp?: string | null
        }
        Update: {
          accuracy_meters?: number | null
          coordinates?: unknown
          driver_id?: string
          heading?: number | null
          id?: string
          speed_kmh?: number | null
          timestamp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "driver_locations_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: true
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
        ]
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
        ComputedFields: never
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
      dynamic_pricing: {
        Row: {
          created_at: string | null
          end_time: string | null
          id: string
          is_active: boolean | null
          multiplier: number | null
          reason: string | null
          start_time: string | null
          zone_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          end_time?: string | null
          id?: string
          is_active?: boolean | null
          multiplier?: number | null
          reason?: string | null
          start_time?: string | null
          zone_id: string
        }
        Update: {
          created_at?: string | null
          end_time?: string | null
          id?: string
          is_active?: boolean | null
          multiplier?: number | null
          reason?: string | null
          start_time?: string | null
          zone_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dynamic_pricing_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "pricing_zones"
            referencedColumns: ["id"]
          },
        ]
      }
      fare_quotes: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          rate_key: string
          request: NonNullable<Json>
          result: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          rate_key: string
          request: NonNullable<Json>
          result: NonNullable<Json>
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          rate_key?: string
          request?: NonNullable<Json>
          result?: NonNullable<Json>
        }
        Relationships: []
      }
      fuel_references: {
        Row: {
          created_at: string
          id: string
          observed_at: string
          source: string
          updated_at: string
          value: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          observed_at: string
          source: string
          updated_at?: string
          value: number
        }
        Update: {
          created_at?: string
          id?: string
          observed_at?: string
          source?: string
          updated_at?: string
          value?: number
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          created_at: string | null
          delivery_id: string | null
          id: string
          message_type: string | null
          read_at: string | null
          recipient_id: string
          ride_id: string | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          delivery_id?: string | null
          id?: string
          message_type?: string | null
          read_at?: string | null
          recipient_id: string
          ride_id?: string | null
          sender_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          delivery_id?: string | null
          id?: string
          message_type?: string | null
          read_at?: string | null
          recipient_id?: string
          ride_id?: string | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_delivery_id_fkey"
            columns: ["delivery_id"]
            isOneToOne: false
            referencedRelation: "deliveries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_ride_id_fkey"
            columns: ["ride_id"]
            isOneToOne: false
            referencedRelation: "active_rides"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string | null
          data: Json | null
          id: string
          message: string
          read_at: string | null
          sent_at: string | null
          title: string
          type: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          data?: Json | null
          id?: string
          message: string
          read_at?: string | null
          sent_at?: string | null
          title: string
          type?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          data?: Json | null
          id?: string
          message?: string
          read_at?: string | null
          sent_at?: string | null
          title?: string
          type?: string | null
          user_id?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          created_at: string
          currency: string
          delivery_address: string | null
          delivery_fee: number
          delivery_type: string | null
          email: string
          fedapay_reference: string | null
          fedapay_transaction_id: string | null
          full_name: string
          id: string
          instructions: string | null
          order_status: string
          package_weight: string | null
          payment_method: string
          payment_status: string
          phone: string
          pickup_address: string | null
          pickup_date: string | null
          pickup_time: string | null
          quote_id: string | null
          service_name: string
          service_price: number
          total_amount: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          delivery_address?: string | null
          delivery_fee?: number
          delivery_type?: string | null
          email: string
          fedapay_reference?: string | null
          fedapay_transaction_id?: string | null
          full_name: string
          id?: string
          instructions?: string | null
          order_status?: string
          package_weight?: string | null
          payment_method?: string
          payment_status?: string
          phone: string
          pickup_address?: string | null
          pickup_date?: string | null
          pickup_time?: string | null
          quote_id?: string | null
          service_name: string
          service_price?: number
          total_amount?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          currency?: string
          delivery_address?: string | null
          delivery_fee?: number
          delivery_type?: string | null
          email?: string
          fedapay_reference?: string | null
          fedapay_transaction_id?: string | null
          full_name?: string
          id?: string
          instructions?: string | null
          order_status?: string
          package_weight?: string | null
          payment_method?: string
          payment_status?: string
          phone?: string
          pickup_address?: string | null
          pickup_date?: string | null
          pickup_time?: string | null
          quote_id?: string | null
          service_name?: string
          service_price?: number
          total_amount?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "fare_quotes"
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
        ComputedFields: never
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
        ComputedFields: never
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
        ComputedFields: never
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
        ComputedFields: never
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
      ratings: {
        Row: {
          comment: string | null
          created_at: string | null
          delivery_id: string | null
          driver_id: string
          id: string
          rating: number | null
          ride_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string | null
          delivery_id?: string | null
          driver_id: string
          id?: string
          rating?: number | null
          ride_id?: string | null
          user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string | null
          delivery_id?: string | null
          driver_id?: string
          id?: string
          rating?: number | null
          ride_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ratings_delivery_id_fkey"
            columns: ["delivery_id"]
            isOneToOne: false
            referencedRelation: "deliveries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ratings_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ratings_ride_id_fkey"
            columns: ["ride_id"]
            isOneToOne: false
            referencedRelation: "active_rides"
            referencedColumns: ["id"]
          },
        ]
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
        ComputedFields: never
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
        ComputedFields: never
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
        ComputedFields: never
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
        ComputedFields: never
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
      transactions: {
        Row: {
          amount: number
          completed_at: string | null
          created_at: string | null
          currency: string | null
          delivery_id: string | null
          failure_reason: string | null
          id: string
          payment_method: string
          phone_number: string | null
          provider_transaction_id: string | null
          ride_id: string | null
          status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          completed_at?: string | null
          created_at?: string | null
          currency?: string | null
          delivery_id?: string | null
          failure_reason?: string | null
          id?: string
          payment_method: string
          phone_number?: string | null
          provider_transaction_id?: string | null
          ride_id?: string | null
          status?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          completed_at?: string | null
          created_at?: string | null
          currency?: string | null
          delivery_id?: string | null
          failure_reason?: string | null
          id?: string
          payment_method?: string
          phone_number?: string | null
          provider_transaction_id?: string | null
          ride_id?: string | null
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_delivery_id_fkey"
            columns: ["delivery_id"]
            isOneToOne: false
            referencedRelation: "deliveries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_ride_id_fkey"
            columns: ["ride_id"]
            isOneToOne: false
            referencedRelation: "active_rides"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vehicles: {
        Row: {
          capacity_kg: number | null
          color: string | null
          created_at: string | null
          driver_id: string | null
          id: string
          insurance_expiry: string | null
          is_active: boolean | null
          license_plate: string
          model: string
          seats: number | null
          technical_control_expiry: string | null
          vehicle_type: string | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          capacity_kg?: number | null
          color?: string | null
          created_at?: string | null
          driver_id?: string | null
          id?: string
          insurance_expiry?: string | null
          is_active?: boolean | null
          license_plate: string
          model: string
          seats?: number | null
          technical_control_expiry?: string | null
          vehicle_type?: string | null
          year?: number | null
        }
        Update: {
          capacity_kg?: number | null
          color?: string | null
          created_at?: string | null
          driver_id?: string | null
          id?: string
          insurance_expiry?: string | null
          is_active?: boolean | null
          license_plate?: string
          model?: string
          seats?: number | null
          technical_control_expiry?: string | null
          vehicle_type?: string | null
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
      webhook_events: {
        Row: {
          event_id: string
          event_type: string | null
          id: string
          payload: Json | null
          processed_at: string
          provider: string
        }
        ComputedFields: never
        Insert: {
          event_id: string
          event_type?: string | null
          id?: string
          payload?: Json | null
          processed_at?: string
          provider: string
        }
        Update: {
          event_id?: string
          event_type?: string | null
          id?: string
          payload?: Json | null
          processed_at?: string
          provider?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_current_cgu: {
        Args: { _accepted: boolean; _version: string }
        Returns: string
      }
      get_primary_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      get_user_role: { Args: { user_uuid: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "transporteur" | "client"
      driver_status: "available" | "busy" | "offline"
      ride_status: "pending" | "confirmed" | "completed" | "cancelled"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "transporteur", "client"],
      driver_status: ["available", "busy", "offline"],
      ride_status: ["pending", "confirmed", "completed", "cancelled"],
    },
  },
} as const
