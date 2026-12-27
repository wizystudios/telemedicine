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
    PostgrestVersion: "12.2.12"
  }
  public: {
    Tables: {
      account_deletion_requests: {
        Row: {
          cancelled_at: string | null
          completed_at: string | null
          created_at: string
          id: string
          reason: string | null
          requested_at: string
          scheduled_for: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          reason?: string | null
          requested_at?: string
          scheduled_for?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          reason?: string | null
          requested_at?: string
          scheduled_for?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ads: {
        Row: {
          created_at: string
          created_by: string | null
          cta_text: string | null
          description: string | null
          display_order: number
          ends_at: string | null
          id: string
          image_url: string | null
          is_active: boolean
          link_url: string | null
          starts_at: string | null
          target_pages: string[] | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          cta_text?: string | null
          description?: string | null
          display_order?: number
          ends_at?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          link_url?: string | null
          starts_at?: string | null
          target_pages?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          cta_text?: string | null
          description?: string | null
          display_order?: number
          ends_at?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          link_url?: string | null
          starts_at?: string | null
          target_pages?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_health_tips: {
        Row: {
          category: string | null
          content: string
          created_at: string
          generated_by_ai: boolean
          id: string
          is_active: boolean
          is_approved: boolean
          language: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content: string
          created_at?: string
          generated_by_ai?: boolean
          id?: string
          is_active?: boolean
          is_approved?: boolean
          language?: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          content?: string
          created_at?: string
          generated_by_ai?: boolean
          id?: string
          is_active?: boolean
          is_approved?: boolean
          language?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      appointment_reminders: {
        Row: {
          appointment_id: string
          created_at: string | null
          id: string
          reminder_type: string
          sent_at: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_id: string
          created_at?: string | null
          id?: string
          reminder_type: string
          sent_at?: string | null
          status?: string | null
        }
        Update: {
          appointment_id?: string
          created_at?: string | null
          id?: string
          reminder_type?: string
          sent_at?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointment_reminders_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      appointments: {
        Row: {
          appointment_date: string
          consultation_type: string | null
          created_at: string | null
          doctor_id: string | null
          duration_minutes: number | null
          fee: number | null
          id: string
          insurance_id: string | null
          meeting_room_id: string | null
          notes: string | null
          patient_id: string | null
          payment_status: string | null
          prescription: string | null
          specialty_id: string | null
          status: string | null
          suggested_time: string | null
          symptoms: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_date: string
          consultation_type?: string | null
          created_at?: string | null
          doctor_id?: string | null
          duration_minutes?: number | null
          fee?: number | null
          id?: string
          insurance_id?: string | null
          meeting_room_id?: string | null
          notes?: string | null
          patient_id?: string | null
          payment_status?: string | null
          prescription?: string | null
          specialty_id?: string | null
          status?: string | null
          suggested_time?: string | null
          symptoms?: string | null
          updated_at?: string | null
        }
        Update: {
          appointment_date?: string
          consultation_type?: string | null
          created_at?: string | null
          doctor_id?: string | null
          duration_minutes?: number | null
          fee?: number | null
          id?: string
          insurance_id?: string | null
          meeting_room_id?: string | null
          notes?: string | null
          patient_id?: string | null
          payment_status?: string | null
          prescription?: string | null
          specialty_id?: string | null
          status?: string | null
          suggested_time?: string | null
          symptoms?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointments_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_insurance_id_fkey"
            columns: ["insurance_id"]
            isOneToOne: false
            referencedRelation: "insurance_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_specialty_id_fkey"
            columns: ["specialty_id"]
            isOneToOne: false
            referencedRelation: "specialties"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          actor_role: string | null
          created_at: string
          description: string | null
          entity_id: string | null
          entity_type: string | null
          event_type: string
          id: string
          metadata: NonNullable<Json>
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          actor_role?: string | null
          created_at?: string
          description?: string | null
          entity_id?: string | null
          entity_type?: string | null
          event_type: string
          id?: string
          metadata?: NonNullable<Json>
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          actor_role?: string | null
          created_at?: string
          description?: string | null
          entity_id?: string | null
          entity_type?: string | null
          event_type?: string
          id?: string
          metadata?: NonNullable<Json>
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      biometric_credentials: {
        Row: {
          created_at: string
          credential_id: string
          device_label: string | null
          id: string
          last_used_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credential_id: string
          device_label?: string | null
          id?: string
          last_used_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          credential_id?: string
          device_label?: string | null
          id?: string
          last_used_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      call_sessions: {
        Row: {
          call_type: string
          created_at: string
          doctor_id: string
          duration_minutes: number | null
          ended_at: string | null
          id: string
          notes: string | null
          patient_id: string
          room_id: string | null
          started_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          call_type: string
          created_at?: string
          doctor_id: string
          duration_minutes?: number | null
          ended_at?: string | null
          id?: string
          notes?: string | null
          patient_id: string
          room_id?: string | null
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          call_type?: string
          created_at?: string
          doctor_id?: string
          duration_minutes?: number | null
          ended_at?: string | null
          id?: string
          notes?: string | null
          patient_id?: string
          room_id?: string | null
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_sessions_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_sessions_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_sessions_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "call_sessions_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      cart_items: {
        Row: {
          created_at: string
          id: string
          medicine_id: string
          pharmacy_id: string
          quantity: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          medicine_id: string
          pharmacy_id: string
          quantity?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          medicine_id?: string
          pharmacy_id?: string
          quantity?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cart_items_medicine_id_fkey"
            columns: ["medicine_id"]
            isOneToOne: false
            referencedRelation: "pharmacy_medicines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cart_items_pharmacy_id_fkey"
            columns: ["pharmacy_id"]
            isOneToOne: false
            referencedRelation: "pharmacies"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          appointment_id: string | null
          created_at: string | null
          delivered_at: string | null
          file_type: string | null
          file_url: string | null
          id: string
          is_read: boolean
          message: string
          message_type: string | null
          read_at: string | null
          sender_id: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          created_at?: string | null
          delivered_at?: string | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          is_read?: boolean
          message: string
          message_type?: string | null
          read_at?: string | null
          sender_id?: string | null
          status?: string | null
        }
        Update: {
          appointment_id?: string | null
          created_at?: string | null
          delivered_at?: string | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          is_read?: boolean
          message?: string
          message_type?: string | null
          read_at?: string | null
          sender_id?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      chatbot_conversations: {
        Row: {
          context: Json | null
          created_at: string
          id: string
          messages: NonNullable<Json>
          session_id: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          context?: Json | null
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          session_id: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          context?: Json | null
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          session_id?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chatbot_conversations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chatbot_conversations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      content_likes: {
        Row: {
          content_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          content_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_likes_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "institution_content"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_likes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_likes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      cookie_consents: {
        Row: {
          analytics: boolean
          created_at: string
          id: string
          ip_hash: string | null
          marketing: boolean
          necessary: boolean
          session_id: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          analytics?: boolean
          created_at?: string
          id?: string
          ip_hash?: string | null
          marketing?: boolean
          necessary?: boolean
          session_id?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          analytics?: boolean
          created_at?: string
          id?: string
          ip_hash?: string | null
          marketing?: boolean
          necessary?: boolean
          session_id?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      diagnostics_runs: {
        Row: {
          created_at: string
          failed: number
          id: string
          org_id: string | null
          org_type: string | null
          passed: number
          ran_by: string | null
          results: NonNullable<Json>
          source: string
          warned: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          failed?: number
          id?: string
          org_id?: string | null
          org_type?: string | null
          passed?: number
          ran_by?: string | null
          results?: NonNullable<Json>
          source?: string
          warned?: number
        }
        Update: {
          created_at?: string
          failed?: number
          id?: string
          org_id?: string | null
          org_type?: string | null
          passed?: number
          ran_by?: string | null
          results?: NonNullable<Json>
          source?: string
          warned?: number
        }
        Relationships: []
      }
      doctor_availability: {
        Row: {
          created_at: string | null
          day_of_week: number | null
          doctor_id: string | null
          end_time: string
          id: string
          is_available: boolean | null
          start_time: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          day_of_week?: number | null
          doctor_id?: string | null
          end_time: string
          id?: string
          is_available?: boolean | null
          start_time: string
        }
        Update: {
          created_at?: string | null
          day_of_week?: number | null
          doctor_id?: string | null
          end_time?: string
          id?: string
          is_available?: boolean | null
          start_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "doctor_availability_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doctor_availability_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      doctor_online_status: {
        Row: {
          created_at: string
          doctor_id: string
          id: string
          is_online: boolean
          last_seen: string
          status_message: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          doctor_id: string
          id?: string
          is_online?: boolean
          last_seen?: string
          status_message?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          doctor_id?: string
          id?: string
          is_online?: boolean
          last_seen?: string
          status_message?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "doctor_online_status_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doctor_online_status_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: true
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      doctor_posts: {
        Row: {
          content: string
          created_at: string
          doctor_id: string
          id: string
          is_published: boolean
          likes_count: number
          tags: string[] | null
          title: string
          updated_at: string
          views_count: number
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          doctor_id: string
          id?: string
          is_published?: boolean
          likes_count?: number
          tags?: string[] | null
          title: string
          updated_at?: string
          views_count?: number
        }
        Update: {
          content?: string
          created_at?: string
          doctor_id?: string
          id?: string
          is_published?: boolean
          likes_count?: number
          tags?: string[] | null
          title?: string
          updated_at?: string
          views_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "doctor_posts_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doctor_posts_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      doctor_profiles: {
        Row: {
          admin_approved_at: string | null
          bio: string | null
          consultation_fee: number | null
          created_at: string | null
          doctor_type: string | null
          education: string[] | null
          experience_years: number | null
          hospital_id: string | null
          hospital_name: string | null
          id: string
          is_available: boolean | null
          is_private: boolean | null
          is_verified: boolean | null
          languages: string[] | null
          license_number: string
          org_approval_reason: string | null
          org_approval_status: string
          org_approved_at: string | null
          polyclinic_id: string | null
          polyclinic_name: string | null
          rating: number | null
          specialty_id: string | null
          total_reviews: number | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_approved_at?: string | null
          bio?: string | null
          consultation_fee?: number | null
          created_at?: string | null
          doctor_type?: string | null
          education?: string[] | null
          experience_years?: number | null
          hospital_id?: string | null
          hospital_name?: string | null
          id?: string
          is_available?: boolean | null
          is_private?: boolean | null
          is_verified?: boolean | null
          languages?: string[] | null
          license_number: string
          org_approval_reason?: string | null
          org_approval_status?: string
          org_approved_at?: string | null
          polyclinic_id?: string | null
          polyclinic_name?: string | null
          rating?: number | null
          specialty_id?: string | null
          total_reviews?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          admin_approved_at?: string | null
          bio?: string | null
          consultation_fee?: number | null
          created_at?: string | null
          doctor_type?: string | null
          education?: string[] | null
          experience_years?: number | null
          hospital_id?: string | null
          hospital_name?: string | null
          id?: string
          is_available?: boolean | null
          is_private?: boolean | null
          is_verified?: boolean | null
          languages?: string[] | null
          license_number?: string
          org_approval_reason?: string | null
          org_approval_status?: string
          org_approved_at?: string | null
          polyclinic_id?: string | null
          polyclinic_name?: string | null
          rating?: number | null
          specialty_id?: string | null
          total_reviews?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "doctor_profiles_hospital_id_fkey"
            columns: ["hospital_id"]
            isOneToOne: false
            referencedRelation: "hospitals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doctor_profiles_polyclinic_id_fkey"
            columns: ["polyclinic_id"]
            isOneToOne: false
            referencedRelation: "polyclinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doctor_profiles_specialty_id_fkey"
            columns: ["specialty_id"]
            isOneToOne: false
            referencedRelation: "specialties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doctor_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doctor_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      doctor_timetable: {
        Row: {
          created_at: string | null
          day_of_week: number
          doctor_id: string
          end_time: string
          id: string
          is_available: boolean | null
          location: string | null
          start_time: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          day_of_week: number
          doctor_id: string
          end_time: string
          id?: string
          is_available?: boolean | null
          location?: string | null
          start_time: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          day_of_week?: number
          doctor_id?: string
          end_time?: string
          id?: string
          is_available?: boolean | null
          location?: string | null
          start_time?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      hospital_insurance: {
        Row: {
          created_at: string | null
          hospital_id: string | null
          id: string
          insurance_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          hospital_id?: string | null
          id?: string
          insurance_id?: string | null
        }
        Update: {
          created_at?: string | null
          hospital_id?: string | null
          id?: string
          insurance_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hospital_insurance_hospital_id_fkey"
            columns: ["hospital_id"]
            isOneToOne: false
            referencedRelation: "hospitals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hospital_insurance_insurance_id_fkey"
            columns: ["insurance_id"]
            isOneToOne: false
            referencedRelation: "insurance_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      hospital_services: {
        Row: {
          ambulance_available: boolean | null
          ambulance_phone: string | null
          category: string | null
          created_at: string
          description: string | null
          hospital_id: string
          id: string
          is_available: boolean | null
          name: string
          price: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ambulance_available?: boolean | null
          ambulance_phone?: string | null
          category?: string | null
          created_at?: string
          description?: string | null
          hospital_id: string
          id?: string
          is_available?: boolean | null
          name: string
          price?: number | null
          updated_at?: string
        }
        Update: {
          ambulance_available?: boolean | null
          ambulance_phone?: string | null
          category?: string | null
          created_at?: string
          description?: string | null
          hospital_id?: string
          id?: string
          is_available?: boolean | null
          name?: string
          price?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hospital_services_hospital_id_fkey"
            columns: ["hospital_id"]
            isOneToOne: false
            referencedRelation: "hospitals"
            referencedColumns: ["id"]
          },
        ]
      }
      hospitals: {
        Row: {
          address: string
          ambulance_available_24h: boolean | null
          ambulance_phone: string | null
          brela_number: string | null
          created_at: string
          description: string | null
          email: string | null
          has_ambulance: boolean | null
          id: string
          is_promoted: boolean | null
          is_verified: boolean | null
          latitude: number | null
          license_document_url: string | null
          logo_url: string | null
          longitude: number | null
          name: string
          org_approval_status: string
          org_rejection_reason: string | null
          owner_id: string
          phone: string | null
          promotion_expires_at: string | null
          rating: number | null
          services: string[] | null
          social_links: NonNullable<Json>
          tin_number: string | null
          total_reviews: number | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          ambulance_available_24h?: boolean | null
          ambulance_phone?: string | null
          brela_number?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          has_ambulance?: boolean | null
          id?: string
          is_promoted?: boolean | null
          is_verified?: boolean | null
          latitude?: number | null
          license_document_url?: string | null
          logo_url?: string | null
          longitude?: number | null
          name: string
          org_approval_status?: string
          org_rejection_reason?: string | null
          owner_id: string
          phone?: string | null
          promotion_expires_at?: string | null
          rating?: number | null
          services?: string[] | null
          social_links?: NonNullable<Json>
          tin_number?: string | null
          total_reviews?: number | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string
          ambulance_available_24h?: boolean | null
          ambulance_phone?: string | null
          brela_number?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          has_ambulance?: boolean | null
          id?: string
          is_promoted?: boolean | null
          is_verified?: boolean | null
          latitude?: number | null
          license_document_url?: string | null
          logo_url?: string | null
          longitude?: number | null
          name?: string
          org_approval_status?: string
          org_rejection_reason?: string | null
          owner_id?: string
          phone?: string | null
          promotion_expires_at?: string | null
          rating?: number | null
          services?: string[] | null
          social_links?: NonNullable<Json>
          tin_number?: string | null
          total_reviews?: number | null
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hospitals_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hospitals_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      institution_content: {
        Row: {
          content_type: string
          content_url: string | null
          created_at: string
          description: string | null
          duration_minutes: number | null
          id: string
          institution_id: string | null
          institution_type: string
          is_published: boolean | null
          likes_count: number | null
          owner_id: string
          tags: string[] | null
          thumbnail_url: string | null
          title: string
          updated_at: string
          views_count: number | null
        }
        ComputedFields: never
        Insert: {
          content_type?: string
          content_url?: string | null
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          institution_id?: string | null
          institution_type: string
          is_published?: boolean | null
          likes_count?: number | null
          owner_id: string
          tags?: string[] | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          views_count?: number | null
        }
        Update: {
          content_type?: string
          content_url?: string | null
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          institution_id?: string | null
          institution_type?: string
          is_published?: boolean | null
          likes_count?: number | null
          owner_id?: string
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          views_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "institution_content_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "institution_content_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance_claims: {
        Row: {
          amount: number
          appointment_id: string
          created_at: string
          id: string
          insurance_id: string
          invoice_note: string | null
          org_id: string
          org_type: string
          patient_id: string | null
          policy_number: string | null
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          submitted_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          appointment_id: string
          created_at?: string
          id?: string
          insurance_id: string
          invoice_note?: string | null
          org_id: string
          org_type: string
          patient_id?: string | null
          policy_number?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_by?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          appointment_id?: string
          created_at?: string
          id?: string
          insurance_id?: string
          invoice_note?: string | null
          org_id?: string
          org_type?: string
          patient_id?: string | null
          policy_number?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "insurance_claims_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: true
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insurance_claims_insurance_id_fkey"
            columns: ["insurance_id"]
            isOneToOne: false
            referencedRelation: "insurance_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance_providers: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          logo_url: string | null
          name: string
          phone: string | null
          short_code: string | null
          updated_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name: string
          phone?: string | null
          short_code?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name?: string
          phone?: string | null
          short_code?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
      insurer_members: {
        Row: {
          created_at: string
          id: string
          insurance_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          insurance_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          insurance_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "insurer_members_insurance_id_fkey"
            columns: ["insurance_id"]
            isOneToOne: false
            referencedRelation: "insurance_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      lab_bookings: {
        Row: {
          booking_date: string | null
          created_at: string
          id: string
          laboratory_id: string
          notes: string | null
          patient_id: string
          result_url: string | null
          service_id: string | null
          status: string
          test_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_date?: string | null
          created_at?: string
          id?: string
          laboratory_id: string
          notes?: string | null
          patient_id: string
          result_url?: string | null
          service_id?: string | null
          status?: string
          test_name: string
          updated_at?: string
        }
        Update: {
          booking_date?: string | null
          created_at?: string
          id?: string
          laboratory_id?: string
          notes?: string | null
          patient_id?: string
          result_url?: string | null
          service_id?: string | null
          status?: string
          test_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lab_bookings_laboratory_id_fkey"
            columns: ["laboratory_id"]
            isOneToOne: false
            referencedRelation: "laboratories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lab_bookings_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lab_bookings_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lab_bookings_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "laboratory_services"
            referencedColumns: ["id"]
          },
        ]
      }
      laboratories: {
        Row: {
          address: string
          brela_number: string | null
          created_at: string
          description: string | null
          email: string | null
          emergency_available: boolean | null
          fax: string | null
          id: string
          is_promoted: boolean | null
          is_verified: boolean | null
          latitude: number | null
          license_document_url: string | null
          logo_url: string | null
          longitude: number | null
          name: string
          opening_hours: Json | null
          org_approval_status: string
          org_rejection_reason: string | null
          owner_id: string
          phone: string | null
          po_box: string | null
          promotion_expires_at: string | null
          rating: number | null
          social_links: NonNullable<Json>
          test_types: string[] | null
          tin_number: string | null
          total_reviews: number | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          brela_number?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          emergency_available?: boolean | null
          fax?: string | null
          id?: string
          is_promoted?: boolean | null
          is_verified?: boolean | null
          latitude?: number | null
          license_document_url?: string | null
          logo_url?: string | null
          longitude?: number | null
          name: string
          opening_hours?: Json | null
          org_approval_status?: string
          org_rejection_reason?: string | null
          owner_id: string
          phone?: string | null
          po_box?: string | null
          promotion_expires_at?: string | null
          rating?: number | null
          social_links?: NonNullable<Json>
          test_types?: string[] | null
          tin_number?: string | null
          total_reviews?: number | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string
          brela_number?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          emergency_available?: boolean | null
          fax?: string | null
          id?: string
          is_promoted?: boolean | null
          is_verified?: boolean | null
          latitude?: number | null
          license_document_url?: string | null
          logo_url?: string | null
          longitude?: number | null
          name?: string
          opening_hours?: Json | null
          org_approval_status?: string
          org_rejection_reason?: string | null
          owner_id?: string
          phone?: string | null
          po_box?: string | null
          promotion_expires_at?: string | null
          rating?: number | null
          social_links?: NonNullable<Json>
          test_types?: string[] | null
          tin_number?: string | null
          total_reviews?: number | null
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "laboratories_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "laboratories_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      laboratory_insurance: {
        Row: {
          created_at: string | null
          id: string
          insurance_id: string | null
          laboratory_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          insurance_id?: string | null
          laboratory_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          insurance_id?: string | null
          laboratory_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "laboratory_insurance_insurance_id_fkey"
            columns: ["insurance_id"]
            isOneToOne: false
            referencedRelation: "insurance_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "laboratory_insurance_laboratory_id_fkey"
            columns: ["laboratory_id"]
            isOneToOne: false
            referencedRelation: "laboratories"
            referencedColumns: ["id"]
          },
        ]
      }
      laboratory_services: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          is_available: boolean | null
          laboratory_id: string
          name: string
          preparation_required: string | null
          price: number | null
          waiting_hours: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_available?: boolean | null
          laboratory_id: string
          name: string
          preparation_required?: string | null
          price?: number | null
          waiting_hours?: number | null
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_available?: boolean | null
          laboratory_id?: string
          name?: string
          preparation_required?: string | null
          price?: number | null
          waiting_hours?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "laboratory_services_laboratory_id_fkey"
            columns: ["laboratory_id"]
            isOneToOne: false
            referencedRelation: "laboratories"
            referencedColumns: ["id"]
          },
        ]
      }
      medical_records: {
        Row: {
          created_at: string
          description: string | null
          doctor_id: string | null
          file_url: string | null
          id: string
          patient_id: string
          record_type: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          doctor_id?: string | null
          file_url?: string | null
          id?: string
          patient_id: string
          record_type: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          doctor_id?: string | null
          file_url?: string | null
          id?: string
          patient_id?: string
          record_type?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      medication_reminders: {
        Row: {
          created_at: string
          dosage: string
          frequency: string
          id: string
          is_active: boolean
          name: string
          next_reminder: string | null
          patient_id: string
          time: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dosage: string
          frequency: string
          id?: string
          is_active?: boolean
          name: string
          next_reminder?: string | null
          patient_id: string
          time: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          dosage?: string
          frequency?: string
          id?: string
          is_active?: boolean
          name?: string
          next_reminder?: string | null
          patient_id?: string
          time?: string
          updated_at?: string
        }
        Relationships: []
      }
      notification_settings: {
        Row: {
          appointment_reminders: boolean
          call_notifications: boolean
          created_at: string
          email_notifications: boolean
          id: string
          message_notifications: boolean
          push_notifications: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          appointment_reminders?: boolean
          call_notifications?: boolean
          created_at?: string
          email_notifications?: boolean
          id?: string
          message_notifications?: boolean
          push_notifications?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          appointment_reminders?: boolean
          call_notifications?: boolean
          created_at?: string
          email_notifications?: boolean
          id?: string
          message_notifications?: boolean
          push_notifications?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_settings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notification_settings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          appointment_id: string | null
          created_at: string | null
          id: string
          is_read: boolean | null
          message: string
          related_id: string | null
          title: string
          type: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message: string
          related_id?: string | null
          title: string
          type?: string | null
          user_id?: string | null
        }
        Update: {
          appointment_id?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message?: string
          related_id?: string | null
          title?: string
          type?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notifications_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      org_ads: {
        Row: {
          clicks_count: number
          created_at: string
          cta_text: string | null
          description: string | null
          display_order: number
          ends_at: string
          hours: string | null
          id: string
          image_url: string | null
          is_active: boolean
          org_id: string
          org_type: string
          owner_id: string
          services: string[] | null
          starts_at: string
          title: string
          updated_at: string
          views_count: number
        }
        ComputedFields: never
        Insert: {
          clicks_count?: number
          created_at?: string
          cta_text?: string | null
          description?: string | null
          display_order?: number
          ends_at?: string
          hours?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          org_id: string
          org_type: string
          owner_id: string
          services?: string[] | null
          starts_at?: string
          title: string
          updated_at?: string
          views_count?: number
        }
        Update: {
          clicks_count?: number
          created_at?: string
          cta_text?: string | null
          description?: string | null
          display_order?: number
          ends_at?: string
          hours?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          org_id?: string
          org_type?: string
          owner_id?: string
          services?: string[] | null
          starts_at?: string
          title?: string
          updated_at?: string
          views_count?: number
        }
        Relationships: []
      }
      org_faqs: {
        Row: {
          answer: string
          created_at: string
          created_by: string | null
          display_order: number
          id: string
          is_published: boolean
          org_id: string
          org_type: string
          question: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string
          created_by?: string | null
          display_order?: number
          id?: string
          is_published?: boolean
          org_id: string
          org_type: string
          question: string
          updated_at?: string
        }
        Update: {
          answer?: string
          created_at?: string
          created_by?: string | null
          display_order?: number
          id?: string
          is_published?: boolean
          org_id?: string
          org_type?: string
          question?: string
          updated_at?: string
        }
        Relationships: []
      }
      org_staff: {
        Row: {
          created_at: string
          id: string
          invited_by: string
          is_active: boolean
          org_id: string
          org_type: string
          permissions: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          invited_by: string
          is_active?: boolean
          org_id: string
          org_type: string
          permissions?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          invited_by?: string
          is_active?: boolean
          org_id?: string
          org_type?: string
          permissions?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      patient_problem_indicators: {
        Row: {
          created_at: string | null
          has_urgent_problem: boolean | null
          id: string
          patient_id: string
          problem_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          has_urgent_problem?: boolean | null
          id?: string
          patient_id: string
          problem_id?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          has_urgent_problem?: boolean | null
          id?: string
          patient_id?: string
          problem_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "patient_problem_indicators_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patient_problem_indicators_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: true
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patient_problem_indicators_problem_id_fkey"
            columns: ["problem_id"]
            isOneToOne: false
            referencedRelation: "patient_problems"
            referencedColumns: ["id"]
          },
        ]
      }
      patient_problems: {
        Row: {
          attachments: Json | null
          category: string
          created_at: string
          id: string
          patient_id: string
          problem_text: string
          resolved_at: string | null
          resolved_by: string | null
          status: string
          updated_at: string
          urgency_level: string
        }
        ComputedFields: never
        Insert: {
          attachments?: Json | null
          category: string
          created_at?: string
          id?: string
          patient_id: string
          problem_text: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          updated_at?: string
          urgency_level?: string
        }
        Update: {
          attachments?: Json | null
          category?: string
          created_at?: string
          id?: string
          patient_id?: string
          problem_text?: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          updated_at?: string
          urgency_level?: string
        }
        Relationships: [
          {
            foreignKeyName: "patient_problems_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patient_problems_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patient_problems_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patient_problems_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      patient_profiles: {
        Row: {
          allergies: string[] | null
          blood_type: string | null
          created_at: string | null
          current_medications: string[] | null
          date_of_birth: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          gender: string | null
          id: string
          medical_history: string[] | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          allergies?: string[] | null
          blood_type?: string | null
          created_at?: string | null
          current_medications?: string[] | null
          date_of_birth?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          gender?: string | null
          id?: string
          medical_history?: string[] | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          allergies?: string[] | null
          blood_type?: string | null
          created_at?: string | null
          current_medications?: string[] | null
          date_of_birth?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          gender?: string | null
          id?: string
          medical_history?: string[] | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "patient_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patient_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      pending_actions: {
        Row: {
          action_type: string
          contact: string
          contact_type: string
          created_at: string
          error: string | null
          expires_at: string
          human_summary: string
          id: string
          is_read: boolean
          matched_user_id: string | null
          payload: NonNullable<Json>
          result_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          contact: string
          contact_type: string
          created_at?: string
          error?: string | null
          expires_at?: string
          human_summary: string
          id?: string
          is_read?: boolean
          matched_user_id?: string | null
          payload?: NonNullable<Json>
          result_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          action_type?: string
          contact?: string
          contact_type?: string
          created_at?: string
          error?: string | null
          expires_at?: string
          human_summary?: string
          id?: string
          is_read?: boolean
          matched_user_id?: string | null
          payload?: NonNullable<Json>
          result_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      pharmacies: {
        Row: {
          address: string
          brela_number: string | null
          created_at: string
          description: string | null
          email: string | null
          emergency_available: boolean | null
          fax: string | null
          id: string
          is_promoted: boolean | null
          is_verified: boolean | null
          latitude: number | null
          license_document_url: string | null
          location_lat: number | null
          location_lng: number | null
          logo_url: string | null
          longitude: number | null
          medications_available: string[] | null
          name: string
          opening_hours: Json | null
          org_approval_status: string
          org_rejection_reason: string | null
          owner_id: string
          phone: string | null
          po_box: string | null
          promotion_expires_at: string | null
          quote_of_day: string | null
          rating: number | null
          services: string[] | null
          social_links: NonNullable<Json>
          tin_number: string | null
          total_reviews: number | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          brela_number?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          emergency_available?: boolean | null
          fax?: string | null
          id?: string
          is_promoted?: boolean | null
          is_verified?: boolean | null
          latitude?: number | null
          license_document_url?: string | null
          location_lat?: number | null
          location_lng?: number | null
          logo_url?: string | null
          longitude?: number | null
          medications_available?: string[] | null
          name: string
          opening_hours?: Json | null
          org_approval_status?: string
          org_rejection_reason?: string | null
          owner_id: string
          phone?: string | null
          po_box?: string | null
          promotion_expires_at?: string | null
          quote_of_day?: string | null
          rating?: number | null
          services?: string[] | null
          social_links?: NonNullable<Json>
          tin_number?: string | null
          total_reviews?: number | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string
          brela_number?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          emergency_available?: boolean | null
          fax?: string | null
          id?: string
          is_promoted?: boolean | null
          is_verified?: boolean | null
          latitude?: number | null
          license_document_url?: string | null
          location_lat?: number | null
          location_lng?: number | null
          logo_url?: string | null
          longitude?: number | null
          medications_available?: string[] | null
          name?: string
          opening_hours?: Json | null
          org_approval_status?: string
          org_rejection_reason?: string | null
          owner_id?: string
          phone?: string | null
          po_box?: string | null
          promotion_expires_at?: string | null
          quote_of_day?: string | null
          rating?: number | null
          services?: string[] | null
          social_links?: NonNullable<Json>
          tin_number?: string | null
          total_reviews?: number | null
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pharmacies_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pharmacies_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      pharmacy_insurance: {
        Row: {
          created_at: string | null
          id: string
          insurance_id: string | null
          pharmacy_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          insurance_id?: string | null
          pharmacy_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          insurance_id?: string | null
          pharmacy_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pharmacy_insurance_insurance_id_fkey"
            columns: ["insurance_id"]
            isOneToOne: false
            referencedRelation: "insurance_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pharmacy_insurance_pharmacy_id_fkey"
            columns: ["pharmacy_id"]
            isOneToOne: false
            referencedRelation: "pharmacies"
            referencedColumns: ["id"]
          },
        ]
      }
      pharmacy_medicines: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          dosage: string | null
          id: string
          in_stock: boolean | null
          name: string
          pharmacy_id: string
          price: number | null
          requires_prescription: boolean | null
          side_effects: string | null
          target_audience: string | null
          usage_instructions: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          dosage?: string | null
          id?: string
          in_stock?: boolean | null
          name: string
          pharmacy_id: string
          price?: number | null
          requires_prescription?: boolean | null
          side_effects?: string | null
          target_audience?: string | null
          usage_instructions?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          dosage?: string | null
          id?: string
          in_stock?: boolean | null
          name?: string
          pharmacy_id?: string
          price?: number | null
          requires_prescription?: boolean | null
          side_effects?: string | null
          target_audience?: string | null
          usage_instructions?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pharmacy_medicines_pharmacy_id_fkey"
            columns: ["pharmacy_id"]
            isOneToOne: false
            referencedRelation: "pharmacies"
            referencedColumns: ["id"]
          },
        ]
      }
      pharmacy_orders: {
        Row: {
          completed_at: string | null
          confirmed_at: string | null
          created_at: string
          delivery_address: string | null
          delivery_person_name: string | null
          delivery_person_phone: string | null
          dispatched_at: string | null
          fulfillment_type: string
          id: string
          medicine_id: string | null
          medicine_name: string
          notes: string | null
          order_code: string | null
          patient_confirmed_at: string | null
          patient_id: string
          patient_phone: string | null
          pharmacy_id: string
          picked_up_at: string | null
          pickup_time: string | null
          prescription_url: string | null
          quantity: number
          ready_at: string | null
          status: string
          total_price: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          confirmed_at?: string | null
          created_at?: string
          delivery_address?: string | null
          delivery_person_name?: string | null
          delivery_person_phone?: string | null
          dispatched_at?: string | null
          fulfillment_type?: string
          id?: string
          medicine_id?: string | null
          medicine_name: string
          notes?: string | null
          order_code?: string | null
          patient_confirmed_at?: string | null
          patient_id: string
          patient_phone?: string | null
          pharmacy_id: string
          picked_up_at?: string | null
          pickup_time?: string | null
          prescription_url?: string | null
          quantity?: number
          ready_at?: string | null
          status?: string
          total_price?: number | null
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          confirmed_at?: string | null
          created_at?: string
          delivery_address?: string | null
          delivery_person_name?: string | null
          delivery_person_phone?: string | null
          dispatched_at?: string | null
          fulfillment_type?: string
          id?: string
          medicine_id?: string | null
          medicine_name?: string
          notes?: string | null
          order_code?: string | null
          patient_confirmed_at?: string | null
          patient_id?: string
          patient_phone?: string | null
          pharmacy_id?: string
          picked_up_at?: string | null
          pickup_time?: string | null
          prescription_url?: string | null
          quantity?: number
          ready_at?: string | null
          status?: string
          total_price?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pharmacy_orders_medicine_id_fkey"
            columns: ["medicine_id"]
            isOneToOne: false
            referencedRelation: "pharmacy_medicines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pharmacy_orders_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pharmacy_orders_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pharmacy_orders_pharmacy_id_fkey"
            columns: ["pharmacy_id"]
            isOneToOne: false
            referencedRelation: "pharmacies"
            referencedColumns: ["id"]
          },
        ]
      }
      polyclinic_insurance: {
        Row: {
          created_at: string | null
          id: string
          insurance_id: string | null
          polyclinic_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          insurance_id?: string | null
          polyclinic_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          insurance_id?: string | null
          polyclinic_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "polyclinic_insurance_insurance_id_fkey"
            columns: ["insurance_id"]
            isOneToOne: false
            referencedRelation: "insurance_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "polyclinic_insurance_polyclinic_id_fkey"
            columns: ["polyclinic_id"]
            isOneToOne: false
            referencedRelation: "polyclinics"
            referencedColumns: ["id"]
          },
        ]
      }
      polyclinic_services: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          is_available: boolean | null
          name: string
          polyclinic_id: string
          price: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_available?: boolean | null
          name: string
          polyclinic_id: string
          price?: number | null
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_available?: boolean | null
          name?: string
          polyclinic_id?: string
          price?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "polyclinic_services_polyclinic_id_fkey"
            columns: ["polyclinic_id"]
            isOneToOne: false
            referencedRelation: "polyclinics"
            referencedColumns: ["id"]
          },
        ]
      }
      polyclinics: {
        Row: {
          address: string
          brela_number: string | null
          created_at: string
          description: string | null
          email: string | null
          id: string
          is_promoted: boolean | null
          is_verified: boolean | null
          latitude: number | null
          license_document_url: string | null
          logo_url: string | null
          longitude: number | null
          name: string
          org_approval_status: string
          org_rejection_reason: string | null
          owner_id: string
          phone: string | null
          promotion_expires_at: string | null
          rating: number | null
          services: string[] | null
          social_links: NonNullable<Json>
          tin_number: string | null
          total_reviews: number | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          brela_number?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          id?: string
          is_promoted?: boolean | null
          is_verified?: boolean | null
          latitude?: number | null
          license_document_url?: string | null
          logo_url?: string | null
          longitude?: number | null
          name: string
          org_approval_status?: string
          org_rejection_reason?: string | null
          owner_id: string
          phone?: string | null
          promotion_expires_at?: string | null
          rating?: number | null
          services?: string[] | null
          social_links?: NonNullable<Json>
          tin_number?: string | null
          total_reviews?: number | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string
          brela_number?: string | null
          created_at?: string
          description?: string | null
          email?: string | null
          id?: string
          is_promoted?: boolean | null
          is_verified?: boolean | null
          latitude?: number | null
          license_document_url?: string | null
          logo_url?: string | null
          longitude?: number | null
          name?: string
          org_approval_status?: string
          org_rejection_reason?: string | null
          owner_id?: string
          phone?: string | null
          promotion_expires_at?: string | null
          rating?: number | null
          services?: string[] | null
          social_links?: NonNullable<Json>
          tin_number?: string | null
          total_reviews?: number | null
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "polyclinics_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "polyclinics_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      post_likes: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_likes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "doctor_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "post_likes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "post_likes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      prescriptions: {
        Row: {
          appointment_id: string | null
          created_at: string
          diagnosis: string | null
          doctor_id: string
          id: string
          medications: NonNullable<Json>
          notes: string | null
          patient_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          created_at?: string
          diagnosis?: string | null
          doctor_id: string
          id?: string
          medications?: NonNullable<Json>
          notes?: string | null
          patient_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          appointment_id?: string | null
          created_at?: string
          diagnosis?: string | null
          doctor_id?: string
          id?: string
          medications?: NonNullable<Json>
          notes?: string | null
          patient_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "prescriptions_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prescriptions_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prescriptions_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prescriptions_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prescriptions_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_visits: {
        Row: {
          entity_id: string
          entity_type: string
          id: string
          visited_at: string
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          entity_id: string
          entity_type: string
          id?: string
          visited_at?: string
          visitor_id?: string | null
        }
        Update: {
          entity_id?: string
          entity_type?: string
          id?: string
          visited_at?: string
          visitor_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          country: string | null
          country_code: string | null
          created_at: string | null
          email: string
          first_name: string | null
          id: string
          last_name: string | null
          must_change_password: boolean
          password_changed_at: string | null
          phone: string | null
          role: Database["public"]["Enums"]["user_role"] | null
          updated_at: string | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          country?: string | null
          country_code?: string | null
          created_at?: string | null
          email: string
          first_name?: string | null
          id: string
          last_name?: string | null
          must_change_password?: boolean
          password_changed_at?: string | null
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          updated_at?: string | null
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          country?: string | null
          country_code?: string | null
          created_at?: string | null
          email?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          must_change_password?: boolean
          password_changed_at?: string | null
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          updated_at?: string | null
          username?: string | null
        }
        Relationships: []
      }
      promotions: {
        Row: {
          created_at: string
          description: string | null
          end_date: string
          entity_id: string
          entity_type: string
          id: string
          is_active: boolean | null
          owner_id: string
          payment_amount: number
          payment_status: string | null
          start_date: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          end_date: string
          entity_id: string
          entity_type: string
          id?: string
          is_active?: boolean | null
          owner_id: string
          payment_amount: number
          payment_status?: string | null
          start_date: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          end_date?: string
          entity_id?: string
          entity_type?: string
          id?: string
          is_active?: boolean | null
          owner_id?: string
          payment_amount?: number
          payment_status?: string | null
          start_date?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "promotions_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "promotions_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          appointment_id: string | null
          created_at: string | null
          doctor_id: string | null
          id: string
          patient_id: string | null
          rating: number | null
          review_text: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          created_at?: string | null
          doctor_id?: string | null
          id?: string
          patient_id?: string | null
          rating?: number | null
          review_text?: string | null
        }
        Update: {
          appointment_id?: string | null
          created_at?: string | null
          doctor_id?: string | null
          id?: string
          patient_id?: string | null
          rating?: number | null
          review_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reviews_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_content: {
        Row: {
          content_id: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          content_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_content_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "institution_content"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_content_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_content_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_doctors: {
        Row: {
          created_at: string
          doctor_id: string
          id: string
          patient_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          doctor_id: string
          id?: string
          patient_id: string
        }
        Update: {
          created_at?: string
          doctor_id?: string
          id?: string
          patient_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_doctors_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_doctors_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_doctors_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_doctors_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "public_doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      specialties: {
        Row: {
          created_at: string | null
          description: string | null
          icon: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      system_settings: {
        Row: {
          created_at: string
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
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
    }
    Views: {
      public_doctors: {
        Row: {
          avatar_url: string | null
          bio: string | null
          consultation_fee: number | null
          doctor_type: string | null
          education: string[] | null
          experience_years: number | null
          first_name: string | null
          hospital_id: string | null
          hospital_name: string | null
          id: string | null
          is_verified: boolean | null
          languages: string[] | null
          last_name: string | null
          org_approval_status: string | null
          polyclinic_id: string | null
          polyclinic_name: string | null
          rating: number | null
          specialty_id: string | null
          specialty_name: string | null
          total_reviews: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "doctor_profiles_hospital_id_fkey"
            columns: ["hospital_id"]
            isOneToOne: false
            referencedRelation: "hospitals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doctor_profiles_polyclinic_id_fkey"
            columns: ["polyclinic_id"]
            isOneToOne: false
            referencedRelation: "polyclinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doctor_profiles_specialty_id_fkey"
            columns: ["specialty_id"]
            isOneToOne: false
            referencedRelation: "specialties"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      _demo_user: {
        Args: {
          _email: string
          _first: string
          _last: string
          _phone: string
          _role: string
        }
        Returns: string
      }
      admin_approve_doctor: {
        Args: { p_approve: boolean; p_doctor_id: string; p_reason?: string }
        Returns: undefined
      }
      admin_audit_logs: {
        Args: {
          _from?: string
          _limit?: number
          _org_id?: string
          _org_type?: string
          _to?: string
        }
        Returns: {
          actor_name: string
          actor_role: string
          created_at: string
          description: string
          entity_id: string
          entity_type: string
          event_type: string
          id: string
          metadata: Json
          user_id: string
        }[]
      }
      admin_backfill_directory: { Args: { _dry_run?: boolean }; Returns: Json }
      admin_license_queue: {
        Args: Record<PropertyKey, never>
        Returns: {
          address: string
          brela_number: string
          created_at: string
          is_verified: boolean
          license_document_url: string
          name: string
          org_approval_status: string
          org_id: string
          org_type: string
          phone: string
          tin_number: string
        }[]
      }
      admin_link_insurer: {
        Args: { _email: string; _insurance_id: string }
        Returns: undefined
      }
      admin_review_org_license: {
        Args: {
          _approve: boolean
          _org_id: string
          _org_type: string
          _reason?: string
        }
        Returns: undefined
      }
      admin_run_diagnostics: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_seed_demo_activity: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_seed_demo_data: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_seed_demo_facilities: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      am_i_insurer: { Args: Record<PropertyKey, never>; Returns: boolean }
      audit_retention_preview: { Args: { _days: number }; Returns: Json }
      can_access_chat_attachment: { Args: { _name: string }; Returns: boolean }
      check_username_available: {
        Args: { username_to_check: string }
        Returns: boolean
      }
      cron_purge_audit_logs: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      dashboard_timeseries: {
        Args: { _days?: number; _org_id?: string; _scope: string }
        Returns: {
          appointments: number
          day: string
          messages: number
          orders: number
          revenue: number
          visits: number
        }[]
      }
      directory_doctor_slots: {
        Args: { _date: string; _doctor_id: string }
        Returns: {
          slot_iso: string
          slot_time: string
        }[]
      }
      doctors_available_on_date: {
        Args: { _date: string }
        Returns: {
          avatar_url: string
          consultation_fee: number
          doctor_id: string
          doctor_type: string
          end_time: string
          first_name: string
          hospital_id: string
          hospital_name: string
          is_online: boolean
          last_name: string
          location: string
          polyclinic_id: string
          polyclinic_name: string
          rating: number
          start_time: string
        }[]
      }
      fuzzy_search_doctors: {
        Args: { lim?: number; q: string }
        Returns: {
          avatar_url: string
          bio: string
          consultation_fee: number
          doctor_type: string
          first_name: string
          last_name: string
          rating: number
          similarity: number
          user_id: string
        }[]
      }
      fuzzy_search_medicines: {
        Args: { lim?: number; q: string }
        Returns: {
          category: string
          dosage: string
          id: string
          in_stock: boolean
          name: string
          pharmacy_id: string
          pharmacy_name: string
          price: number
          similarity: number
        }[]
      }
      get_chat_peer: {
        Args: { _id: string }
        Returns: {
          avatar_url: string
          first_name: string
          id: string
          last_name: string
          role: Database["public"]["Enums"]["user_role"]
        }[]
      }
      get_current_user_role: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_my_profile: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          country: string
          country_code: string
          email: string
          first_name: string
          id: string
          last_name: string
          phone: string
          role: Database["public"]["Enums"]["user_role"]
          username: string
        }[]
      }
      get_or_create_chat_thread: {
        Args: { _other_id: string }
        Returns: string
      }
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_content_views: {
        Args: { content_id_param: string }
        Returns: undefined
      }
      increment_org_ad_metric: {
        Args: { _ad_id: string; _metric: string }
        Returns: undefined
      }
      increment_post_views: {
        Args: { post_id_param: string }
        Returns: undefined
      }
      insurer_claims: {
        Args: Record<PropertyKey, never>
        Returns: {
          amount: number
          appointment_date: string
          created_at: string
          id: string
          insurance_name: string
          invoice_note: string
          org_name: string
          patient_name: string
          policy_number: string
          review_note: string
          status: string
        }[]
      }
      insurer_review_claim: {
        Args: { _approve: boolean; _claim_id: string; _note: string }
        Returns: undefined
      }
      is_admin_or_super_admin: { Args: { _user_id: string }; Returns: boolean }
      is_hospital_owner_of_doctor: {
        Args: { _doctor_id: string; _user_id: string }
        Returns: boolean
      }
      is_org_owner: {
        Args: { _org_id: string; _org_type: string; _user_id: string }
        Returns: boolean
      }
      is_polyclinic_owner_of_doctor: {
        Args: { _doctor_id: string; _user_id: string }
        Returns: boolean
      }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
      log_audit_event: {
        Args: {
          _description?: string
          _entity_id?: string
          _entity_type?: string
          _event_type: string
          _metadata?: Json
          _user_agent?: string
        }
        Returns: string
      }
      lookup_user_by_contact: {
        Args: { contact: string }
        Returns: {
          email: string
          first_name: string
          id: string
          last_name: string
          phone: string
        }[]
      }
      lookup_user_id_by_email: { Args: { _email: string }; Returns: string }
      my_biometric_devices: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          credential_id: string
          device_label: string
          id: string
          last_used_at: string
        }[]
      }
      org_approve_doctor: {
        Args: { p_approve: boolean; p_doctor_id: string; p_reason?: string }
        Returns: undefined
      }
      org_dashboard_stats: {
        Args: { p_org_id: string; p_org_type: string }
        Returns: Json
      }
      org_insurance_bookings: {
        Args: { _org_id: string; _org_type: string }
        Returns: {
          appointment_date: string
          appointment_id: string
          claim_status: string
          doctor_name: string
          fee: number
          insurance_id: string
          insurance_name: string
          patient_name: string
          payment_status: string
        }[]
      }
      org_member_ids: {
        Args: { _org_id: string; _org_type: string }
        Returns: {
          user_id: string
        }[]
      }
      owns_institution_logo: { Args: { _name: string }; Returns: boolean }
      owns_org: {
        Args: { _org_id: string; _org_type: string }
        Returns: boolean
      }
      pharmacy_lookup_orders: {
        Args: { _pharmacy_id: string; _q: string }
        Returns: {
          created_at: string
          fulfillment_type: string
          id: string
          medicine_name: string
          order_code: string
          patient_first_name: string
          patient_last_name: string
          patient_phone: string
          quantity: number
          status: string
          total_price: number
        }[]
      }
      pharmacy_mark_picked_up: {
        Args: { _order_code: string; _pharmacy_id: string }
        Returns: {
          completed_at: string | null
          confirmed_at: string | null
          created_at: string
          delivery_address: string | null
          delivery_person_name: string | null
          delivery_person_phone: string | null
          dispatched_at: string | null
          fulfillment_type: string
          id: string
          medicine_id: string | null
          medicine_name: string
          notes: string | null
          order_code: string | null
          patient_confirmed_at: string | null
          patient_id: string
          patient_phone: string | null
          pharmacy_id: string
          picked_up_at: string | null
          pickup_time: string | null
          prescription_url: string | null
          quantity: number
          ready_at: string | null
          status: string
          total_price: number | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "pharmacy_orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      public_doctor_reviews: {
        Args: { _doctor_id: string }
        Returns: {
          created_at: string
          id: string
          rating: number
          review_text: string
        }[]
      }
      purge_audit_logs: { Args: { _days?: number }; Returns: Json }
      record_profile_visit: {
        Args: { p_entity_id: string; p_entity_type: string }
        Returns: undefined
      }
      reset_my_biometric: { Args: Record<PropertyKey, never>; Returns: Json }
      run_scheduled_diagnostics: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      submit_insurance_claim: {
        Args: {
          _appointment_id: string
          _note: string
          _org_id: string
          _org_type: string
          _policy_number: string
        }
        Returns: string
      }
      update_doctor_online_status: {
        Args: { is_online_param: boolean; status_message_param?: string }
        Returns: undefined
      }
      user_belongs_to_org: {
        Args: { _org_id: string; _org_type: string; _user_id: string }
        Returns: boolean
      }
      wizy_create_pharmacy_order_for_contact: {
        Args: {
          p_contact: string
          p_delivery_address?: string
          p_fulfillment_type?: string
          p_medicine_id: string
          p_medicine_name: string
          p_notes?: string
          p_patient_phone?: string
          p_pharmacy_id: string
          p_pickup_time?: string
          p_quantity?: number
        }
        Returns: {
          medicine_name: string
          order_id: string
          patient_id: string
          quantity: number
          total_price: number
        }[]
      }
      wizy_doctor_slots: {
        Args: { _date?: string; _doctor_id: string }
        Returns: Json
      }
      wizy_find_org: {
        Args: { _lim?: number; _query: string }
        Returns: {
          address: string
          logo_url: string
          name: string
          org_id: string
          org_type: string
          phone: string
          rating: number
          score: number
        }[]
      }
      wizy_list_my_orders: {
        Args: { _limit?: number; _user_id: string }
        Returns: {
          created_at: string
          id: string
          medicine_name: string
          pharmacy_name: string
          quantity: number
          status: string
          total_price: number
        }[]
      }
      wizy_org_overview: {
        Args: { _date?: string; _org_id: string; _org_type: string }
        Returns: Json
      }
      wizy_recent_chats: {
        Args: { _limit?: number; _user_id: string }
        Returns: {
          last_at: string
          last_message: string
          other_id: string
          other_name: string
          unread_count: number
        }[]
      }
      wizy_unread_summary: {
        Args: { _user_id: string }
        Returns: {
          total_unread: number
          unread_appointments: number
          unread_messages: number
          unread_orders: number
          unread_other: number
        }[]
      }
    }
    Enums: {
      app_role:
        | "patient"
        | "doctor"
        | "hospital_owner"
        | "pharmacy_owner"
        | "lab_owner"
        | "admin"
        | "super_admin"
        | "polyclinic_owner"
      user_role:
        | "patient"
        | "doctor"
        | "admin"
        | "hospital_owner"
        | "pharmacy_owner"
        | "lab_owner"
        | "polyclinic_owner"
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
      app_role: [
        "patient",
        "doctor",
        "hospital_owner",
        "pharmacy_owner",
        "lab_owner",
        "admin",
        "super_admin",
        "polyclinic_owner",
      ],
      user_role: [
        "patient",
        "doctor",
        "admin",
        "hospital_owner",
        "pharmacy_owner",
        "lab_owner",
        "polyclinic_owner",
      ],
    },
  },
} as const
