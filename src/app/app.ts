import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { supabase } from './services/supabase.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html'
})
export class App {

  message: string = '';
  messages: string[] = [];

  async loginWithGoogle() {
    await supabase.auth.signInWithOAuth({
      provider: 'google'
    });
  }

  async sendMessage() {
  if (this.message.trim() === '') return;

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const content = this.message;

  await supabase
    .from('messages')
    .insert({
      content: content,
      email: user.email
    });

  this.messages.push(content);
  this.message = '';
  }
}