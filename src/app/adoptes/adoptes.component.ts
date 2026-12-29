import { Chat } from './../chat';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { listeChats } from '../constantes/liste-chats';
import { GetChatService } from '../services/get-chat.service';

@Component({
  selector: 'app-adoptes',
  templateUrl: './adoptes.component.html',
  styleUrls: ['./../chatons-dispo/chatons-dispo.component.scss']
})
export class AdoptesComponent implements OnInit {

  sexe: string = "m,f";
  etat: string = 'dispo,option,reserve,eval';
  chatonsAdoptes?: Chat[];

  constructor(
    private router: Router,
    private getChatServ: GetChatService
  ) { }

  ngOnInit(): void {
    this.chatonsAdoptes = listeChats.filter((c:Chat)=> c.statut === 'reserve');
  }

  navigate(nom: string) {
    const chat:Chat = listeChats.find((c: Chat) => c.nom === nom)!;
    this.getChatServ.setChat(chat);
    this.router.navigate([`/chat/${nom}`]);
  }

}
